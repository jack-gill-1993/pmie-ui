// lib/pmieApi.ts

export function getPMIEBaseUrl() {
  const base = process.env.NEXT_PUBLIC_PMIE_API_BASE;
  if (!base) throw new Error("Missing NEXT_PUBLIC_PMIE_API_BASE in .env.local");
  return base.replace(/\/+$/, ""); // remove trailing slash
}

export async function pmieGetJson<T>(path: string): Promise<T> {
  const base = getPMIEBaseUrl();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;

  const res = await fetch(url, {
    // IMPORTANT: this runs in the browser for client components
    // so keep it simple for now.
    method: "GET",
    headers: { "Accept": "application/json" },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`PMIE API ${res.status} ${res.statusText}: ${text}`);
  }

  return res.json() as Promise<T>;
}
