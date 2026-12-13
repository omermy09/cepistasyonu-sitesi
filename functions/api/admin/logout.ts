/** POST /api/admin/logout — oturum çerezini temizler. */
import { json } from "../../_lib/http";
import { clearSessionCookie } from "../../_lib/auth";
import type { PagesHandler } from "../../_lib/context";

export const onRequestPost: PagesHandler = async () => {
  return json({ ok: true }, 200, { "Set-Cookie": clearSessionCookie() });
};
