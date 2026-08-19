import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

const PAYPAL_VERIFY_URL = process.env.NEXT_PUBLIC_PAYPAL_SANDBOX === "true"
  ? "https://ipnpb.sandbox.paypal.com/cgi-bin/webscr"
  : "https://ipnpb.paypal.com/cgi-bin/webscr";

const MERCHANT_EMAIL = process.env.NEXT_PUBLIC_PAYPAL_EMAIL || "";

// PayPal sends POST to this endpoint after a payment
// POST /api/paypal/ipn
export async function POST(req: NextRequest) {
  const raw = await req.text();

  // Step 1: verify IPN with PayPal
  const verifyBody = "cmd=_notify-validate&" + raw;
  let verified = false;
  try {
    const verifyRes = await fetch(PAYPAL_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: verifyBody,
    });
    const verifyText = await verifyRes.text();
    verified = verifyText === "VERIFIED";
  } catch (err) {
    console.error("[IPN] PayPal verify request failed:", err);
    return new NextResponse("OK", { status: 200 });
  }

  if (!verified) {
    console.warn("[IPN] INVALID IPN — ignoring");
    return new NextResponse("OK", { status: 200 });
  }

  // Step 2: parse fields
  const params = new URLSearchParams(raw);
  const get = (k: string) => params.get(k) || "";

  const paymentStatus  = get("payment_status");
  const receiverEmail  = get("receiver_email");
  const txnId          = get("txn_id");
  const mcGross        = get("mc_gross");
  const mcFee          = get("mc_fee");
  const mcCurrency     = get("mc_currency");
  const payerEmail     = get("payer_email");
  const customField    = get("custom");   // username passed from frontend
  const itemName       = get("item_name");
  const itemNumber     = get("item_number");
  const quantity       = get("quantity");
  const paymentType    = get("payment_type");
  const txnType        = get("txn_type");
  const pendingReason  = get("pending_reason");
  const notifyVersion  = get("notify_version");
  const verifySign     = get("verify_sign");
  const firstName      = get("first_name");
  const lastName       = get("last_name");
  const addressStreet  = get("address_street");
  const addressCity    = get("address_city");
  const addressState   = get("address_state");
  const addressZip     = get("address_zip");
  const addressCountry = get("address_country");
  const addressStatus  = get("address_status");
  const payerStatus    = get("payer_status");
  const parentTxnId    = get("parent_txn_id");

  const pool = getPool();

  try {
    // Step 3: check for duplicate txn_id
    const [existing] = await pool.execute<RowDataPacket[]>(
      "SELECT id FROM cp_txnlog WHERE txn_id = ? LIMIT 1",
      [txnId],
    );
    if (existing.length > 0) {
      console.log("[IPN] Duplicate txn_id, skipping:", txnId);
      return new NextResponse("OK", { status: 200 });
    }

    // Step 4: validate merchant email
    if (MERCHANT_EMAIL && receiverEmail.toLowerCase() !== MERCHANT_EMAIL.toLowerCase()) {
      console.warn("[IPN] receiver_email mismatch:", receiverEmail);
      return new NextResponse("OK", { status: 200 });
    }

    // Step 5: find account by username (custom field)
    const [accounts] = await pool.execute<RowDataPacket[]>(
      "SELECT account_id FROM login WHERE userid = ? LIMIT 1",
      [customField],
    );
    const accountId: number | null = accounts.length > 0 ? accounts[0].account_id : null;

    // Step 6: log to cp_txnlog regardless of status
    await pool.execute(
      `INSERT INTO cp_txnlog
         (account_id, server_name, credits, receiver_email, item_name, item_number,
          quantity, payment_status, pending_reason, mc_gross, mc_fee, mc_currency,
          parent_txn_id, txn_id, txn_type, first_name, last_name,
          address_street, address_city, address_state, address_zip,
          address_country, address_status, payer_email, payer_status,
          payment_type, notify_version, verify_sign, process_date)
       VALUES (?, 'NeRO', 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        accountId, receiverEmail, itemName, itemNumber,
        quantity, paymentStatus, pendingReason, mcGross, mcFee, mcCurrency,
        parentTxnId, txnId, txnType, firstName, lastName,
        addressStreet, addressCity, addressState, addressZip,
        addressCountry, addressStatus, payerEmail, payerStatus,
        paymentType, notifyVersion, verifySign,
      ],
    );

    // Step 7: credit CP only for Completed payments
    if (paymentStatus === "Completed" && accountId) {
      const credits = calculateCredits(parseFloat(mcGross), mcCurrency);

      // Update cp_txnlog credits
      await pool.execute(
        "UPDATE cp_txnlog SET credits = ? WHERE txn_id = ?",
        [credits, txnId],
      );

      // Credit CP in acc_reg_num
      const [cpRow] = await pool.execute<RowDataPacket[]>(
        "SELECT value FROM acc_reg_num WHERE account_id = ? AND `key` = '#CASHPOINTS' LIMIT 1",
        [accountId],
      );
      if (cpRow.length > 0) {
        await pool.execute(
          "UPDATE acc_reg_num SET value = value + ? WHERE account_id = ? AND `key` = '#CASHPOINTS'",
          [credits, accountId],
        );
      } else {
        await pool.execute(
          "INSERT INTO acc_reg_num (account_id, `key`, `index`, value) VALUES (?, '#CASHPOINTS', 0, ?)",
          [accountId, credits],
        );
      }

      console.log(`[IPN] Credited ${credits} CP to account ${accountId} (${customField}) — txn ${txnId}`);
    }
  } catch (err) {
    console.error("[IPN] DB error:", err);
  }

  return new NextResponse("OK", { status: 200 });
}

// Map USD amount → CP credits
// Matches DONATE_AMOUNTS in config.ts
function calculateCredits(usd: number, currency: string): number {
  if (currency !== "USD") return 0;
  const packages: Record<number, number> = {
    1.00:  100_000,
    2.50:  250_000,
    5.00:  500_000,
    10.00: 1_000_000,
    50.00: 5_000_000,
  };
  return packages[usd] ?? Math.floor(usd * 100_000);
}
