// SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// Copyright (c) 2026 Aryalleh (https://github.com/Aryalleh)
// Required Notice: keep this header in all copies. Noncommercial use only; see LICENSE and NOTICE. [id: c412b59a-5967-4255-b0f5-300d8aa80040]
/**
 * Bale Bot API types.
 *
 * Bale implements a Telegram-compatible Bot API surface, so we reuse the
 * Telegram type definitions. This module exists as the canonical import point
 * for Bale-side code and to give the shapes Bale-flavored names.
 */
export type {
  Update,
  Message,
  Chat,
  User,
  MessageEntity,
  PhotoSize,
  FileBase,
  Video,
  Audio,
  Voice,
  Animation,
  Location,
  Contact,
  InlineKeyboardButton,
  InlineKeyboardMarkup,
  TgFile as BaleFile,
  ApiResponse,
} from "./telegram.js";
