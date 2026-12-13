/**
 * Cloudflare Pages Functions için oturum doğrulama.
 * Node `crypto` yerine Web Crypto (Workers runtime) kullanılır;
 * token biçimi ve çerez kuralları eski src/lib/auth.ts ile aynıdır.
 */

export const SESSION_COOKIE = "ci_admin_session";
const SESSION_VERSION = "cepistasyonu-session-v1";

const enc = new TextEncoder();

function toHex(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Sabit süreli hex/string karşılaştırması (zamanlama saldırısına kapalı). */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** HMAC-SHA256(hex) — anahtar=şifre, mesaj=oturum sürümü. */
async function hmacHex(key: string, message: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(message));
  return toHex(sig);
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(value));
  return toHex(digest);
}

/** Doğru şifreden türetilen oturum token'ı. */
export function tokenForPassword(password: string): Promise<string> {
  return hmacHex(password, SESSION_VERSION);
}

/** Verilen şifre, ADMIN_PASSWORD ile eşleşiyor mu? (timing-safe, Node sürümüyle aynı semantic) */
export async function passwordMatches(provided: string, adminPassword: string): Promise<boolean> {
  if (!adminPassword) return false;
  const [a, b] = await Promise.all([sha256Hex(provided), sha256Hex(adminPassword)]);
  return safeEqual(a, b);
}

/** ADMIN_PASSWORD'tan beklenen token'ı üretir (yoksa null). */
export async function expectedTokenFor(adminPassword: string | undefined): Promise<string | null> {
  if (!adminPassword) return null;
  return hmacHex(adminPassword, SESSION_VERSION);
}

/** İstek sahibi admin mi? (Bearer → çerez sırasıyla denenir) */
export async function isAdmin(
  req: Request,
  adminPassword: string | undefined,
  expected: string | null,
): Promise<boolean> {
  if (!expected || !adminPassword) return false;

  // 1) Authorization başlığı (önizleme iframe'inde çerez engellenebilir — yedek yol)
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) {
    if (safeEqual(auth.slice(7), expected)) return true;
  }

  // 2) httpOnly oturum çerezi (ana yol)
  const value = readCookie(req, SESSION_COOKIE);
  if (value && safeEqual(value, expected)) return true;

  return false;
}

/** Kısayol: beklenen token'ı üretip isAdmin ile doğrular. */
export async function requireAdmin(req: Request, adminPassword: string | undefined): Promise<boolean> {
  const expected = await expectedTokenFor(adminPassword);
  return isAdmin(req, adminPassword, expected);
}

/** Cookie başlığını ayrıştırır. */
export function readCookie(req: Request, name: string): string | null {
  const header = req.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    if (part.slice(0, eq).trim() === name) return decodeURIComponent(part.slice(eq + 1).trim());
  }
  return null;
}

/** httpOnly + Secure + Partitioned oturum çerezi (CHIPS; önizleme iframe'i için zorunlu). */
export function sessionCookie(token: string): string {
  return [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    "Max-Age=604800",
    "Partitioned",
  ].join("; ");
}

/** Oturumu sonlandırır (aynı niteliklerle silinir). */
export function clearSessionCookie(): string {
  return [`${SESSION_COOKIE}=`, "Path=/", "HttpOnly", "Secure", "SameSite=Lax", "Max-Age=0", "Partitioned"].join(
    "; ",
  );
}
