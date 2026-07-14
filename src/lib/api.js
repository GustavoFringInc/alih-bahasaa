/**
 * Send a translation request to NaraRouter AI.
 *
 * Uses OpenAI-compatible chat completions format:
 *   POST https://router.bynara.id/v1/chat/completions
 *
 * @param {string} systemPrompt - The system prompt for the chosen style
 * @param {string} userMessage - The formatted user message with text
 * @returns {Promise<string>} The translated text
 */

// In dev, requests go through Vite's proxy (see vite.config.js) so the
// browser sees a same-origin request and skips the CORS preflight
// (NaraRouter's API does not currently return Access-Control-Allow-Origin
// headers — verified via curl preflight).
//
// Caveat: this same-origin trick is ONLY active in `vite dev`.
//   - `vite preview` (serves the built dist/ statically) does NOT apply
//     the proxy — CORS will fail again.
//   - any static production deploy (Vercel/Netlify/Cloudflare Pages/etc.)
//     also does NOT apply the proxy — you'll need a server-side proxy
//     (Cloudflare Worker / Vercel function / your own backend) before
//     shipping. That proxy will hold the API key server-side too, which
//     also fixes the more serious issue of the VITE_ var being visible to
//     anyone visiting the deployed site via DevTools.
const NARAROUTER_BASE = '/v1'

export async function translateText(systemPrompt, userMessage) {
  const apiKey = import.meta.env.VITE_NARAROUTER_API_KEY

  if (!apiKey) {
    throw new Error(
      'naranouter api key is missing. set vite_naranouter_api_key in your .env file.'
    )
  }

  const response = await fetch(`${NARAROUTER_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'tencent-hy3',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    // NaraRouter returns OpenAI-style errors: { error: { message, type } }
    const errorMsg =
      data?.error?.message || data?.error || response.statusText
    throw new Error(`translation failed: ${errorMsg}`)
  }

  // Standard OpenAI chat completions response shape
  const translation = data?.choices?.[0]?.message?.content

  if (!translation) {
    throw new Error('unexpected response format from naranouter api')
  }

  return translation
}
