/**
 * Send a translation request via the local serverless proxy at /api/translate.
 *
 * The NARAROUTER_API_KEY is read SERVER-SIDE only (see api/translate.js).
 * Browser → /api/translate → NaraRouter. No key is sent from the client
 * and no VITE_-prefixed key is bundled into the JS.
 *
 * @param {string} text - Indonesian source text
 * @param {string} targetLang - Style key: 'formal' | 'casual' | 'slang' | 'genz'
 * @returns {Promise<string>} The translated (lowercase) text
 */

export async function translateText(text, targetLang) {
  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, targetLang }),
  })

  let data = {}
  try {
    data = await response.json()
  } catch {
    throw new Error('invalid response from translation service')
  }

  if (!response.ok) {
    throw new Error(data?.error || `translation failed (${response.status})`)
  }

  if (typeof data?.translatedText !== 'string') {
    throw new Error('unexpected response from translation service')
  }

  return data.translatedText
}
