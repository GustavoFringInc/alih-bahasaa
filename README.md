# alih bahasa — Indonesian ↔ English Contextual Translator

A Neo-Brutalism single-page translator that converts Indonesian text to English while preserving emotional tone, nuance, and connotation. Choose from four output styles: **Formal**, **Casual**, **Slang**, or **Gen Z**.

All output is forced to lowercase.

---

## Quick Start

```bash
# Install dependencies
npm install

# Copy the env template and add your API key
cp .env.example .env
# then edit .env and set your VITE_NARAROUTER_API_KEY

# Start the dev server
npm run dev
```

The app runs at **http://localhost:3001**.

---

## API Backend — NaraRouter

The app calls [NaraRouter](https://bynara.id), an OpenAI-compatible AI router, directly from the browser. It uses:

- **Endpoint**: `https://router.bynara.id/v1/chat/completions`
- **Model**: `tencent-hy3`
- **Format**: OpenAI chat completions (`messages` array with `system` and `user` roles)

### Setup

1. Get a NaraRouter API key from [bynara.id](https://bynara.id)
2. Add it to `.env`:

```env
VITE_NARAROUTER_API_KEY=sk-nry-your-key-here
```

> **CORS & development proxy.** NaraRouter's API does **not** return `Access-Control-Allow-Origin` headers (verified by curl preflight), so a plain browser `fetch()` fails with the dreaded `NetworkError when attempting to fetch resource`. To work around this in dev, requests are routed through [Vite's server proxy](https://vitejs.dev/config/server-options.html#server-proxy) — see `vite.config.js`. The key side effect: `src/lib/api.js` uses a *relative* base URL (`/v1`), so the browser sees a same-origin request and skips the CORS preflight entirely. `vite dev` on port 3001 works out of the box.

### Production deployment

The dev proxy only runs while `vite dev` is running. `vite preview` and any static-host deploy (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.) will hit CORS again. You need a small **server-side proxy**:

- [Cloudflare Worker](https://developers.cloudflare.com/workers/) (free tier ~100k req/day) — easiest, no servers to manage
- [Vercel Serverless Function](https://vercel.com/docs/functions) — easy if you're already on Vercel
- Any tiny Node/Express server you control

Pick one, give it a `/v1/*` route that forwards to `https://router.bynara.id/v1/*` with the `Authorization: Bearer …` header attached server-side, then point `src/lib/api.js`'s `NARAROUTER_BASE` at that path. A server-side proxy also fixes a secondary problem: right now the `VITE_*`-prefixed API key ships inside the JS bundle and is visible to anyone who opens DevTools → Sources on the deployed site — a server proxy keeps the key server-side.

### How It Works

The app sends requests in OpenAI-compatible format:

```json
{
  "model": "tencent-hy3",
  "messages": [
    { "role": "system", "content": "you are a translator..." },
    { "role": "user", "content": "translate this: \"...\"" }
  ]
}
```

And parses the standard OpenAI response: `data.choices[0].message.content`.

### Error Format

NaraRouter returns OpenAI-style errors:

```json
{
  "error": {
    "message": "A valid API key is required.",
    "type": "unauthorized"
  }
}
```

---

## Building for Production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

---

## Project Structure

```
translator-app/
├── src/
│   ├── components/       # React components
│   │   ├── Header.jsx
│   │   ├── InputPanel.jsx
│   │   ├── StyleSelector.jsx
│   │   ├── TranslateButton.jsx
│   │   └── OutputPanel.jsx
│   ├── hooks/
│   │   └── useTranslate.js
│   ├── lib/
│   │   ├── api.js        # API call helper
│   │   └── prompts.js    # System prompt templates
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Design

Neo-Brutalism aesthetic featuring:
- 4px solid black borders
- Offset box-shadows with no blur
- High-contrast accent colors (yellow, pink, blue)
- Bold, uppercase typography
- Playful rotation offsets
- Responsive mobile-first layout
