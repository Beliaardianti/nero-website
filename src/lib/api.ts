function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem("nero_token");
}

export function saveToken(token: string) {
  sessionStorage.setItem("nero_token", token);
}

export function clearToken() {
  sessionStorage.removeItem("nero_token");
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const NeroAPI = {
  enabled() {
    return true;
  },
  async post<T = unknown>(
    path: string,
    body: Record<string, unknown>,
  ): Promise<{ ok: boolean; data?: T; error?: string }> {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 12000);
      const r = await fetch(path, {
        method: "POST",
        signal: ctl.signal,
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(body),
      });
      clearTimeout(t);
      const j = await r.json().catch(() => null);
      if (!j) return { ok: false, error: "Server did not respond properly" };
      return j;
    } catch {
      return { ok: false, error: "Could not reach the server" };
    }
  },
  async get<T = unknown>(type: string): Promise<T | null> {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 6000);
      const r = await fetch(`/api/stats/${encodeURIComponent(type)}`, {
        signal: ctl.signal,
        credentials: "same-origin",
        headers: authHeaders(),
      });
      clearTimeout(t);
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.ok ? j.data : null;
    } catch {
      return null;
    }
  },
  async getUrl<T = unknown>(url: string): Promise<{ ok: boolean; data?: T; error?: string }> {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 6000);
      const r = await fetch(url, {
        signal: ctl.signal,
        credentials: "same-origin",
        headers: authHeaders(),
      });
      clearTimeout(t);
      const j = await r.json().catch(() => null);
      if (!j) return { ok: false, error: "No response" };
      return j;
    } catch {
      return { ok: false, error: "Could not reach the server" };
    }
  },
};
