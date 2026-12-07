# Deployment and provider limits

The latest terminal revision intentionally replaces the older static-only/local-WebGPU architecture. All pages/assets remain static; only `/api/chat` is serverless. No database or auth service is needed.

## Prepare the provider account

1. Create or select a Groq project and a restricted server-side API key. Confirm access to `openai/gpt-oss-20b`, the current fixed model in `server/chat.ts`. If account/model availability changes, change only that server constant and rerun tests; clients cannot select models.
2. Set the organization's provider budget before enabling public chat. Paid account owners can use **Settings → Billing → Limits**, add a monthly limit and alerts, then save. Groq's tracking can lag 10–15 minutes, so this is not an instantaneous exact-dollar cutoff. Free accounts use their provider quota instead. No paid plan or budget amount is silently selected by this repository. [Groq spend-limit documentation](https://console.groq.com/docs/spend-limits), [rate limits](https://console.groq.com/docs/rate-limits), [supported models](https://console.groq.com/docs/models).
3. This session has no authenticated provider access. The account-level limit could not be configured here; do not treat the application rate caps as a substitute for a provider spending cap. `CHAT_ENABLED=false` prevents all provider requests until an owner completes the setup.

## Local development with a real key

Copy `.dev.vars.example` to `.dev.vars` and replace the placeholder locally; set `CHAT_ENABLED=true` only after account limits are configured. The file is ignored by Git. Do not paste a key into chat, frontend source, HTML, a `VITE_*` variable or `wrangler.jsonc`.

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

`wrangler.jsonc` includes static assets, SPA routing, API-first routing, two Rate Limiting bindings and a small CPU ceiling. Binding namespace IDs must be unique within your Cloudflare account; adjust the two supplied IDs if they collide with an existing application.

```sh
npx wrangler login
npx wrangler secret put GROQ_API_KEY
npm run build
npm run check:worker
```

The secret command accepts the key through the terminal prompt and stores it server-side. After confirming the provider budget/quota, change only `CHAT_ENABLED` to `"true"` in `wrangler.jsonc`, then deploy:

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
- No application transcript persistence or request-body logging is enabled. Groq processes the conversation remotely under its own [data policies](https://console.groq.com/docs/your-data).
