# Nīti

Ancient counsel for modern life. Ask a life question and receive a calm, structured reading through the Bhagavad Gita and Kautilya's Arthashastra, powered by Gemini.

## What it does

- A one-page counsel desk: write your situation, pick both texts, the Gita, or the Arthashastra, and receive a structured reading.
- Each reading gives the heart of the matter, a Gita passage, an Arthashastra passage, three practical next steps, and one question to carry.
- Without a Gemini key, the site works in demo mode and clearly labels every answer as an example.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Connect Gemini

The site shows example readings until `GEMINI_API_KEY` is set. Do not commit the key.

- Create a key at [Google AI Studio](https://aistudio.google.com/api-keys).
- Add `GEMINI_API_KEY` as an environment secret in your local or hosting environment.
- Optional: set `GEMINI_MODEL`. The default is `gemini-3.8-flash`, with `gemini-flash-latest` as a fallback.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |

## Project map

- `app/page.tsx` — landing page
- `components/CounselDesk.tsx` — question form and reading view
- `app/api/guide/route.ts` — API route, validation, and rate limit
- `lib/gemini.ts` — Gemini request, prompt, schema, and safety rules
- `lib/demo.ts` — example reading when no key is set
- `app/styles/` — base, counsel desk, reading, and section styles

## A note on the answers

Nīti offers reflective guidance from classical texts. It is not a therapist, doctor, lawyer, or financial adviser. The prompts ask Gemini to avoid invented citations and to point people toward qualified help or emergency services when needed.
