const PW_RULES = {
  len:   (pw: string) => pw.length >= 8 && pw.length <= 31,
  upper: (pw: string) => /[A-Z]/.test(pw),
  lower: (pw: string) => /[a-z]/.test(pw),
  digit: (pw: string) => /[0-9]/.test(pw),
  name:  (pw: string, user: string) => !user || !pw.toLowerCase().includes(user.toLowerCase()),
};

const PW_TEXT: Record<string, string> = {
  len:   "Your password must be between 8 and 31 characters.",
  upper: "Your password must contain at least 1 uppercase letter.",
  lower: "Your password must contain at least 1 lowercase letter.",
  digit: "Your password must contain at least 1 number.",
  name:  "Your password cannot contain your username.",
};

export function pwCheck(pw: string, user = "") {
  return Object.fromEntries(
    Object.entries(PW_RULES).map(([k, fn]) => [k, fn(pw, user)])
  ) as Record<string, boolean>;
}

export function pwFirstError(pw: string, user = "") {
  const r = pwCheck(pw, user);
  for (const k in r) if (!r[k]) return PW_TEXT[k];
  return null;
}
