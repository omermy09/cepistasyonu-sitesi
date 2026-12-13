/** GET /api/admin/session — {authed}. */
import { json } from "../../_lib/http";
import { requireAdmin } from "../../_lib/auth";
import type { PagesHandler } from "../../_lib/context";

export const onRequestGet: PagesHandler = async ({ request, env }) => {
  const authed = await requireAdmin(request, env.ADMIN_PASSWORD);
  return json({ authed }, 200, { "Cache-Control": "no-store" });
};
