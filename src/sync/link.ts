// Connect a second device by scanning a QR code instead of copying the token.
// The token sits after the "#", a part of the address that browsers never send to a server.

export const deviceLink = (site: string, token: string) => `${site}#/settings?connect=${encodeURIComponent(token)}`;

/** The token carried by a scanned link, or null if this is an ordinary visit. */
export function linkToken(params: URLSearchParams): string | null {
  const t = params.get("connect")?.trim() ?? "";
  return /^[A-Za-z0-9_]{20,255}$/.test(t) ? t : null;
}
