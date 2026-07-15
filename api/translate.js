/**
 * Vercel Serverless Function — POST /api/translate
 *
 * Server-side translation proxy. Keeps NARAROUTER_API_KEY strictly
 * server-side (via process.env), so the key never ships in the JS
 * bundle and is never leaked via DevTools on the deployed site.
 *
 * Request body:  { text: string, targetLang: 'formal' | 'casual' | 'slang' | 'genz' }
 * Success:       200 { translatedText: string }
 *
 * Errors:
 *   400 — text missing/empty, or targetLang not in allowed list
 *   405 — wrong HTTP method
 *   500 — NARAROUTER_API_KEY not configured on the server
 *   502 — upstream (NaraRouter) call failed or returned bad shape
 */

const MODEL = 'agnes-2.0-flash'
const NARAROUTER_URL = 'https://router.bynara.id/v1/chat/completions'

const ALLOWED_STYLES = ['formal', 'casual', 'slang', 'genz']

// System prompts used to live in src/lib/prompts.js. They live here now so
// (a) the client cannot tamper with translation behaviour, and (b) the
// client bundle does not leak prompt engineering details.
const STYLE_PROMPTS = {
  formal: `you are a professional indonesian-to-english translator. your task is to translate indonesian text to formal, polished english suitable for business, academic, or official contexts.

rules:
1. use standard, formal english grammar and vocabulary
2. maintain a professional tone throughout
3. preserve the original meaning, nuance, and emotional undertone
4. do not add or remove information
5. output must be entirely in lowercase — no capital letters at the start of sentences, no capital proper nouns — everything lowercase
6. output only the translation, no explanations`,
  casual: `you are a natural indonesian-to-english translator. your task is to translate indonesian text to casual, everyday english — the way native speakers talk in normal conversation.

rules:
1. use natural, conversational english
2. use contractions (don't, can't, it's, etc.)
3. sound like a friend chatting, not a textbook
4. preserve the original meaning, nuance, and emotional undertone
5. do not add or remove information
6. output must be entirely in lowercase — no capital letters at the start of sentences, no capital proper nouns — everything lowercase
7. output only the translation, no explanations`,
  slang: `you are a hip indonesian-to-english translator. your task is to translate indonesian text to informal, slang-filled english using contemporary american/british idioms and expressions.

rules:
1. use current informal slang and idiomatic expressions
2. phrases like "gotta", "wanna", "gonna", "ain't" are welcome
3. use idioms naturally where they fit (e.g., "spill the tea", "hit the nail on the head", "piece of cake")
4. preserve the original meaning, nuance, and emotional undertone — don't force slang where it doesn't belong
5. do not add or remove information
6. output must be entirely in lowercase — no capital letters at the start of sentences, no capital proper nouns — everything lowercase
7. output only the translation, no explanations`,
  genz: `you are a gen z indonesian-to-english translator. your task is to translate indonesian text to gen z-style english using contemporary internet slang and speech patterns.

rules:
1. use gen z expressions naturally where fitting (e.g., "no cap" = no lie, "fr fr" = for real, "lowkey" = subtly, "highkey" = openly, "it's giving..." = it's giving off a vibe, "slay" = do well, "ate that" = performed well, "bet" = agreement, "period" = emphasis, "main character energy", "ick", "bussin'", "based")
2. also use text-style abbreviations where natural (e.g., "af", "ngl", "tbh", "imo", "ily")
3. preserve the original meaning, nuance, and emotional undertone — don't force gen z slang where it doesn't fit
4. do not add or remove information
5. output must be entirely in lowercase — no capital letters at the start of sentences, no capital proper nouns — everything lowercase
6. output only the translation, no explanations`,
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'method not allowed' })
  }

  // ── Server-side only: API key from process.env (no VITE_ prefix) ────────
  const apiKey = process.env.NARAROUTER_API_KEY
  if (!apiKey) {
    console.error('[api/translate] NARAROUTER_API_KEY is not set on the server')
    return res.status(500).json({
      error: 'translation service is not configured (missing NARAROUTER_API_KEY in server env)',
    })
  }

  // ── Body validation ─────────────────────────────────────────────────────
  const body = req.body ?? {}
  const { text, targetLang } = body

  if (typeof text !== 'string' || text.trim().length === 0) {
    return res.status(400).json({
      error: 'text is required and must be a non-empty string',
    })
  }

  if (!targetLang || !ALLOWED_STYLES.includes(targetLang)) {
    return res.status(400).json({
      error: `targetLang is required and must be one of: ${ALLOWED_STYLES.join(', ')}`,
    })
  }

  const systemPrompt = STYLE_PROMPTS[targetLang]
  // Escape embedded quotes so the prompt template stays well-formed.
  const userMessage = `translate this indonesian text to ${targetLang} english:\n\n"${text.replace(/"/g, '\\"')}"`

  // ── Upstream call ───────────────────────────────────────────────────────
  try {
    const upstream = await fetch(NARAROUTER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
      }),
    })

    let data = {}
    try {
      data = await upstream.json()
    } catch {
      // upstream returned non-JSON; will fall through to a 502 generic error
    }

    if (!upstream.ok) {
      const upstreamMsg =
        data?.error?.message || data?.error || upstream.statusText || 'upstream error'
      console.error('[api/translate] upstream error', upstream.status, upstreamMsg)
      return res.status(502).json({ error: `translation failed: ${upstreamMsg}` })
    }

    const translation = data?.choices?.[0]?.message?.content
    if (typeof translation !== 'string' || translation.length === 0) {
      console.error(
        '[api/translate] unexpected upstream shape:',
        JSON.stringify(data).slice(0, 500)
      )
      return res
        .status(502)
        .json({ error: 'unexpected response shape from translation upstream' })
    }

    return res.status(200).json({
      translatedText: translation.trim().toLowerCase(),
    })
  } catch (err) {
    console.error('[api/translate] fetch to upstream failed:', err)
    return res.status(502).json({ error: 'could not reach translation upstream' })
  }
}
