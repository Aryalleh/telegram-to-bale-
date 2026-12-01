// SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// Copyright (c) 2026 Aryalleh (https://github.com/Aryalleh)
// Required Notice: keep this header in all copies. Noncommercial use only; see LICENSE and NOTICE. [id: c412b59a-5967-4255-b0f5-300d8aa80040]
/**
 * Cloudflare Worker environment bindings.
 *
 * Secrets are injected at runtime by Cloudflare and are never committed to the
 * repository. See wrangler.jsonc for the list of required secrets.
 */
export interface Env {
  /** D1 database binding (see wrangler.jsonc). */
  DB: D1Database;

  // --- Secrets (wrangler secret put ...) ---
  TELEGRAM_BOT_TOKEN: string;
  BALE_BOT_TOKEN: string;
  TELEGRAM_WEBHOOK_SECRET: string;
  BALE_WEBHOOK_SECRET: string;
  ADMIN_API_SECRET: string;

  // --- Vars (wrangler.jsonc) ---
  TELEGRAM_API_BASE: string;
  BALE_API_BASE: string;

  // --- Static assets (admin dashboard) ---
  ASSETS: Fetcher;

  // --- Optional bindings ---
  SYNC_QUEUE?: Queue<unknown>;
  MEDIA_BUCKET?: R2Bucket;
}

/** The two platforms the system bridges. */
export type Platform = "telegram" | "bale";

/**
 * Where a synchronized message originated. Used for loop prevention so a
 * bot-generated mirror is never treated as a fresh user message.
 */
export type MessageSource =
  | "telegram_user"
  | "telegram_bot_mirror"
  | "bale_user"
  | "bale_bot_mirror";
