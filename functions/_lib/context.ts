/** Pages Functions istek bağlamı (Cloudflare'in PagesFunction tipine karşılık gelir). */
import type { Env } from "./store";

export interface PagesContext {
  request: Request;
  env: Env;
  params: Record<string, string | string[]>;
  /** Yanıt sonrası işleri arka planda sürdürür (build hook tetiklemesi gibi). */
  waitUntil?: (promise: Promise<unknown>) => void;
  next?: () => Promise<Response>;
  data?: Record<string, unknown>;
}

export type PagesHandler = (context: PagesContext) => Response | Promise<Response>;
