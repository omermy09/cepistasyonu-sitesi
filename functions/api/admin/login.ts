/** POST /api/admin/login — {password} → {ok, token} + httpOnly çerez. */
import { json } from "../../_lib/http";
import { passwordMatches, sessionCookie, tokenForPassword } from "../../_lib/auth";
import type { PagesHandler } from "../../_lib/context";

export const onRequestPost: PagesHandler = async ({ request, env }) => {
  const password = env.ADMIN_PASSWORD;
  if (!password) return json({ error: "Sunucu yapılandırması eksik." }, 500);

  const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
  if (!body || typeof body.password !== "string") return json({ error: "Geçersiz istek." }, 400);
  if (!(await passwordMatches(body.password, password))) {
    return json({ error: "Şifre yanlış" }, 401);
  }

  const token = await tokenForPassword(password);
  return json({ ok: true, token }, 200, {
    "Set-Cookie": sessionCookie(token),
    "Cache-Control": "no-store",
  });
};
