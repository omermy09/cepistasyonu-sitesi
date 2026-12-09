import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "ci_admin_session";
const SESSION_VERSION = "cepistasyonu-session-v1";

function expectedToken(): string | null {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) return null;
  return createHmac("sha256", pass).update(SESSION_VERSION).digest("hex");
}

export function tokenForPassword(password: string): string {
  return createHmac("sha256", password).update(SESSION_VERSION).digest("hex");
}

export function passwordMatches(provided: string): boolean {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) return false;
  const a = createHash("sha256").update(provided).digest();
  const b = createHash("sha256").update(pass).digest();
  return timingSafeEqual(a, b);
}

export async function isAdmin(req?: Request): Promise<boolean> {
  const expected = expectedToken();
  if (!expected) return false;

  // 1) Authorization başlığı (önizleme iframe'inde çerez engellenebilir — yedek yol)
  const auth = req?.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) {
    const token = auth.slice(7);
    const a = Buffer.from(token, "utf8");
    const b = Buffer.from(expected, "utf8");
    if (a.length === b.length && timingSafeEqual(a, b)) return true;
  }

  // 2) httpOnly oturum çerezi (ana yol)
  const store = await cookies();
  const value = store.get(SESSION_COOKIE)?.value;
  if (!value) return false;
  const a = Buffer.from(value, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
  // Önizleme iframe'i üçüncü taraf bağlamda olabilir: CHIPS (partitioned) +
  // Secure birlikte zorunlu; Chrome'da çerezin kabulünü sağlar.
  secure: true,
  partitioned: true,
};
