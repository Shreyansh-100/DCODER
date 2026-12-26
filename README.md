# D_CODER

Student technical society website for Delhi Technological University. React and Vite serve the five pages. The CRT terminal streams Gemini replies through a server-side LangGraph handler.

## Local development

Use Node 22.19 or newer within the Node 22 release line.

```sh
npm ci
cp .env.example .env   # Only if .env does not already exist
npm run dev:api       # Terminal 1
npm run dev           # Terminal 2, http://localhost:5173
```

Set `GEMINI_API_KEY` in `.env` for live replies. The terminal has built-in commands and a fallback when Gemini is unavailable. Run `npm run build`, `npm run test:api` and `npm test` to verify changes. On a fresh machine, install the browser with `npx playwright install chromium` before running `npm test`.

## Repository

| Path | Contents |
| --- | --- |
| `src/` | Pages, UI components, styles, terminal client and society content |
| `public/assets/` | Images, models and other assets served by the site |
| `api/chat.ts` | Vercel entry point for the terminal |
| `server/` | Shared chat handler and local development server |
| `tests/` | Browser regression tests |
| `scripts/` | Asset preparation and verification tools |
| `docs/` | Design briefs, asset credits, third-party notices and verification history |

Generated captures and supplied source material stay local. This workspace preserves earlier captures and originals in `.local/`.

## Deploy

Push your commit to GitHub and import the repository in Vercel. The root configuration builds the frontend to `dist/` and serves `/api/chat` as a Node function. Add `GEMINI_API_KEY` and `CHAT_ENABLED=true` in Vercel for live replies. [Deployment guide](DEPLOYMENT.md)
