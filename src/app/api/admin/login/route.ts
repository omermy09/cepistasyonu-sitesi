import { NextResponse } from "next/server";
import { passwordMatches, SESSION_COOKIE, sessionCookieOptions, tokenForPassword } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: "Admin şifresi sunucuda tanımlı değil (ADMIN_PASSWORD)." },
      { status: 500 },
    );
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const password = typeof body?.password === "string" ? body.password : "";
  if (!passwordMatches(password)) {
    return NextResponse.json({ error: "Şifre yanlış" }, { status: 401 });
  }

  const token = tokenForPassword(password);
  const res = NextResponse.json({ ok: true, token });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  return res;
}
