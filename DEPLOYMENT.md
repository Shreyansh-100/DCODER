# Deploy D_CODER to Vercel

## GitHub

1. Review `git status --short` and `git diff --stat`. The archive moves appear as deletions because Git ignores the local copies.
2. Stage and review the release with `git add -A` and `git diff --cached --stat`.
3. Commit and push to your GitHub repository. Keep the project root at the repository root.

`.env`, Vercel metadata, raw source material, generated captures and build output are ignored. Source files and deployable assets remain tracked. Earlier commits retain their original contents.

## Vercel

1. Import the GitHub repository as a Vercel project. Use the repository root and the Vite preset. `vercel.json` sets the build command, output directory, headers and direct routes for all five pages.
2. Add the following server-side variables in the project settings. Select Production and any Preview environments where you want live replies.
3. Deploy or redeploy after changing environment variables. Open each page by URL, then send a free-text prompt from the CRT on Home.

| Variable | Value |
| --- | --- |
| `GEMINI_API_KEY` | Your Gemini API key. Mark it sensitive in Vercel. |
| `CHAT_ENABLED` | `true` to enable live chat |
| `GEMINI_MODEL` | Optional. The application defaults to `gemini-3.5-flash-lite`. |

Leave the `VITE_` prefix off the key. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Chat limits

The function keeps the request size and token limits and streams responses through a same-origin endpoint. In-memory counters allow six requests per client and 60 requests per minute per function instance. For protection across instances, configure a Vercel Firewall rate limit for `/api/chat` and review the Gemini project's usage limits before enabling public chat. The terminal falls back to built-in responses when hosted generation is unavailable. [Vercel Firewall rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

## Verify locally

Use Node 22 and run `npm run build`, `npm run test:api` and `npm test`. For the local CRT, run `npm run dev:api` alongside `npm run dev`. [Vercel Vite guide](https://vercel.com/docs/frameworks/frontend/vite)
