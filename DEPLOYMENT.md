# Deployment and provider limits

The latest terminal revision intentionally replaces the older static-only/local-WebGPU architecture. All pages/assets remain static; only `/api/chat` is serverless. No database or auth service is needed.

## Prepare the provider account

Create a project and a server-side API key in [Google AI Studio](https://aistudio.google.com/api-keys). Review the project's [Gemini quota and rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) before enabling public chat. The default model is `gemini-3.5-flash-lite`; the backend can override it with `GEMINI_MODEL`.

## Local development with a real key

Use Node 22.19 or newer. Run `npx playwright install chromium` before running the browser suite on a fresh machine.

Enter your key in the Git-ignored `.env` file. If the file is absent on a fresh checkout, copy `.env.example` to `.env` first. Keep the key in the backend environment and out of any `VITE_*` variable. Restart the API process after changing the file.

```sh
npm ci
npm run dev:api
# In a second terminal:
npm run dev
```

The Node development adapter shares the production handler and uses local in-memory counters. To test Cloudflare's actual rate-limit bindings/assets locally:

```sh
npm run build
npm run dev:worker
```

Wrangler runs on port 8787 by default in the supplied script. Do not run both local API adapters on the same port.

## Cloudflare deployment

`wrangler.jsonc` includes static assets, SPA routing, API-first routing, two Rate Limiting bindings Node.js compatibility for LangGraph and a CPU ceiling. Binding namespace IDs must be unique within your Cloudflare account; adjust the two supplied IDs if they collide with an existing application.

```sh
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npm run build
npm run check:worker
```

The secret command accepts the key through the terminal prompt and stores it server-side. After reviewing the provider quota, change only `CHAT_ENABLED` to `"true"` in `wrangler.jsonc`, then deploy:

```sh
npx wrangler deploy
```

No deployment was performed during this implementation. Once deployed, verify direct navigation to `/`, `/about`, `/faculty`, `/events`, `/projects`, static JS/model MIME types, streamed replies, cancellation, account quota failure and keyboard/mobile behavior on HTTPS.

## Limits and failure behavior

- Per-client binding: six requests per 60 seconds, using a daily SHA-256 client key derived from Cloudflare's connecting-IP header. Raw IPs/transcripts are not logged by application code.
- Site binding: 60 chat requests per 60 seconds. Cloudflare's native limits are approximate and apply independently per location; they are not a strict global spend ceiling. [Cloudflare rate-limit binding behavior](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).
- Request validation fixes the server's system prompt, provider URL, model, token ceiling and settings. User-supplied system/tool/model fields are rejected. No arbitrary URL proxy, tool calls, shell execution or HTML rendering is exposed.
- Only same-origin JSON POSTs are accepted; no permissive CORS response is added. Origin checks deter browser cross-site use but are not authentication—direct clients still rely on rate and provider caps.
- Provider errors, exhausted quotas, missing bindings/secret and disabled chat yield safe errors. The frontend keeps the terminal usable through canned wit, with an honest connection notice and no architecture/provider labels.
- Client cancellation aborts upstream fetch/stream work; an absolute 25-second upstream timeout and response byte cap bound stalled requests. The provider may still charge for work already performed before cancellation.
- No application transcript persistence or request-body logging is enabled. Gemini processes the conversation remotely under the [Gemini API terms](https://ai.google.dev/gemini-api/terms).
