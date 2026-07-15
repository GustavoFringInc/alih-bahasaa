/**
 * Style metadata for the translator UI dropdown (label and emoji only).
 *
 * The translation behaviour — system prompts, targetLang validation,
 * upstream call, lowercase enforcement — now lives server-side in
 * /api/translate (api/translate.js). This file is a UI-only mirror and
 * holds no security-sensitive information.
 */

export const STYLES = {
  formal: { label: 'formal', emoji: '💼' },
  casual: { label: 'casual', emoji: '💬' },
  slang: { label: 'slang', emoji: '🔥' },
  genz: { label: 'gen z', emoji: '✨' },
}
