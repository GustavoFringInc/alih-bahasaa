# alih bahasa — Indonesian ↔ English Contextual Translator

A Neo-Brutalism single-page translator that converts Indonesian text to English while preserving emotional tone, nuance, and connotation. Choose from four output styles: **Formal**, **Casual**, **Slang**, or **Gen Z**.

All output is forced to lowercase.

---

## Quick Start

```bash
# Install dependencies
npm install

# Copy the env template and add your API key (server-side only)
cp .env.example .env.local
# then edit .env.local and set NARAROUTER_API_KEY (NO VITE_ prefix)

# Start the dev server
npm run dev
```

The app runs at **http://localhost:3001**. Local `/api/translate` is served by the `api/translate.js` Serverless Function; use `npx vercel dev` (or equivalent) when developing the function path locally.

---

## API Backend — NaraRouter (via Vercel Serverless Function)

The app talks to [NaraRouter](https://bynara.id) through a Vercel Serverless Function. The API key stays on the server — the function reads it from `process.env.NARAROUTER_API_KEY` and attaches the `Authorization` header server-side.

- **Endpoint (browser)** : `POST /api/translate`
- **Endpoint (server)** : `https://router.bynara.id/v1/chat/completions`
- **Model**             : `agnes-2.0-flash`
- **Format**            : OpenAI chat completions (`messages` array with `system` and `user` roles)

### Request / response shape

```jsonc
// request
POST /api/translate
Content-Type: application/json

{ "text": "halo apa kabar", "targetLang": "casual" }

// success (200)
{ "translatedText": "hey what's up" }

// error (4xx / 5xx)
{ "error": "translation failed: ..." }
```

`targetLang` is one of: `formal`, `casual`, `slang`, `genz`. The server picks the matching system prompt and forces the upstream output to lowercase before returning it.

### Setup

1. Get a NaraRouter API key from [bynara.id](https://bynara.id).
2. Set the key **server-side only** (no `VITE_` prefix):

   **Production (Vercel)** — Dashboard → Project → Settings → Environment Variables → add  
   `NARAROUTER_API_KEY = sk-nry-your-key-here` (tick Production / Preview / Development as needed), then **redeploy**.

   **Local dev** — create `.env.local` (git-ignored) at the project root:
   ```env
   NARAROUTER_API_KEY=sk-nry-your-key-here
   ```
   …and run `npm run dev`. The `/api/translate` route is routed to `api/translate.js` automatically — locally you can exercise it with `npx vercel dev`.

### Why server-side?

Storing the key in a `VITE_*` env var bundles the literal value into the JS shipped to every visitor — anyone can read it from DevTools → Sources, and abuse it for as long as the key stays valid. Routing through `/api/translate` keeps `process.env.NARAROUTER_API_KEY` on the server, lets us control rate-limiting / observability later, and means a key rotation only requires a redeploy (no client refresh).

### Error Format (upstream)

NaraRouter returns OpenAI-style errors, which the serverless function passes through (with a 502 status to the caller):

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
├── api/
│   └── translate.js      # Vercel Serverless Function (server-side NaraRouter call)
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
│   │   ├── api.js        # → /api/translate (no API key in client)
│   │   └── prompts.js    # UI-only style metadata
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
