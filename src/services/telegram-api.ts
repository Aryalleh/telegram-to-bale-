// SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// Copyright (c) 2026 Aryalleh (https://github.com/Aryalleh)
// Required Notice: keep this header in all copies. Noncommercial use only; see LICENSE and NOTICE. [id: c412b59a-5967-4255-b0f5-300d8aa80040]
import type { Env } from "../types/env.js";
import { BotApiClient } from "./bot-api.js";

/** Construct a Bot API client bound to the Telegram platform. */
export function telegramApi(env: Env): BotApiClient {
  return new BotApiClient(env.TELEGRAM_API_BASE, env.TELEGRAM_BOT_TOKEN, "telegram");
}
