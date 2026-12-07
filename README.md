# D_CODER

React / TypeScript / Vite website for D_CODER at Delhi Technological University. The visual reference document and latest UI/terminal revision supersede earlier provisional specifications. Existing `.agents/skills` remain unchanged.

The five pages (Home, Our DNA, Faculty, The Arena and The Lab) remain static. Only `POST /api/chat` runs a minimal serverless Cloudflare Worker, which streams a hosted Groq response. **WebLLM, its worker, model downloads and WebGPU requirements have been removed.**

## Run

Node 20.19+ or supported newer Node:

```sh
npm ci
npm run dev        # http://localhost:5173
npm run dev:api    # separate terminal, local /api/chat on 127.0.0.1:8787
npm run typecheck
npm run test:api
npm test
npm run build
npm run check:worker
```

`dev:api` reads an optional `.dev.vars`; Vite proxies `/api` to it. Without an enabled key, the retro terminal remains immediately usable through a friendly, clearly signalled canned-response fallback. It never asks the visitor to download anything or enable an engine. Local development uses in-memory rate counters; production uses Cloudflare bindings.

## Hosted chat setup

See [DEPLOYMENT.md](DEPLOYMENT.md) for the exact server-side setup, budget controls and deployment commands. No account credentials were available in this session, so **live hosted generation and account-level spending limits have not been activated or verified**. `CHAT_ENABLED` ships as `false` to avoid unbudgeted provider requests. The frontend, endpoint, streaming transport, error paths, rate limiting and local Cloudflare asset routing were tested without making paid inference requests.

The endpoint uses a fixed `openai/gpt-oss-20b` Groq model, low reasoning effort and a 384-token completion limit. Provider/model choice is invisible in the visitor interface. Conversation history exists only in frontend state and is sent to the endpoint as bounded plain-text turns. There is no application database, authentication, analytics or transcript logging. Provider data-handling policies still apply; this is no longer on-device processing.

Validation and controls: same-origin JSON POST only, 16 KiB request-body limit, up to nine alternating user-led messages, 1,200 characters per message and 4,800 characters total, fixed system prompt/model/token settings, six requests/minute per client and 60/minute site-wide per Cloudflare location, 25-second upstream timeout, 64 KiB response ceiling, abort propagation and generic non-leaking errors. The browser has a 30-second timeout and batches token updates once per animation frame.

## UI and motion

- Space Grotesk, Inter and IBM Plex Mono; black/gray surfaces and neon-blue detail.
- The compact CRT opens the terminal directly, with a small hover/focus hint. The sparse, sharp binary boot lasts seven seconds; opening headlines, their supporting copy and the wordmark use a 1.4-second decrypt reveal after it clears, preserving their final widths and blue emphasis.
- Four gray Home feature cards replace the old activity links and white DTU block. Each card has a restrained cyan edge and a direct page link.
- The official React Bits LightRays JS/CSS implementation supplies the background with the user's top-right white-ray settings. Local adaptations cap pixel work, pause during overlays/robot playback and respect reduced motion.
- The council uses circular placement, spring settling and sampled momentum adapted from the public React Bits CircularCarousel source. Existing member card faces, names, positions, demo images and dossier dialogs are preserved.
- All pages use one Lenis smoother for desktop wheel input; touch and reduced-motion scrolling stay native. Keyboard input cancels residual inertia, dialogs/boot pause the smoother, and route changes reset it.
- Past and current Lab work share one window-scrolled card-stack system, with no inner scroll areas. Completed work uses warm amber/brown; current work uses cool blue-green. Home cards enter from alternating sides and settle in normal document flow without pinning or overlap.
- The walking guardian enters on The Lab while page scrolling remains available. The background light fades in after the walk; text animates during it. Reduced motion skips the robot, and Escape or a loading-failure timeout finishes its entrance.
- The native cursor remains visible. Its cyan streak follows page content and dialog content; inputs, selection, touch and reduced motion retain ordinary behavior.

## Demo content

The user requested populated content. Student profiles are now edited in `src/data/council.ts` (five supplied photos); faculty profiles are edited in `src/data/faculty.ts` (seven supplied images). Names, positions, branches and bios are editable per record, with neutral labels until entered. Supplied originals remain in `ref/`; deployable copies live in `public/assets/council`, `public/assets/faculty` and `public/assets/brand`. The supplied logo is used in the header, footer and favicon. Other timeline, event and project development records remain in `demo-content.ts`, controlled by `DEMO_CONTENT` in `src/data/demo.ts`. Visible testing annotations remain removed.

Sample external links use `example.com`; the non-deliverable sample email uses `dcoder.example`. Terminal commands `team`, `events` and `projects` list the sample records. Set the demo flag to false to restore the empty official-content slots, then populate those slots with verified records.

## Evidence

[VERIFICATION.md](VERIFICATION.md) records actual checks and remaining limits. [PERFORMANCE.md](PERFORMANCE.md) distinguishes the initial redesign measurements from the subsequent refinement. Screenshots and raw metrics are in `artifacts/before`, `artifacts/pre-refinement`, `artifacts/refinement` and the current `artifacts/original-effects`. Reference captures are analysis evidence, not production assets.

To reproduce local screenshots/profiles:

```sh
node scripts/profile.mjs refinement
node scripts/scroll-profile.mjs
node scripts/effects-profile.mjs
```

This environment needs `LD_LIBRARY_PATH=/tmp/dcoder-browser-libs/root/usr/lib/x86_64-linux-gnu` before Playwright commands. On a normal development machine, install Playwright's standard OS dependencies instead. Do not overwrite the retained baseline artifacts unintentionally.

Production assets build to `dist/`; the Worker config serves them directly, with SPA fallback for all five page routes and API-first routing for `/api/*`. No site has been published by this implementation.

The user chose original implementations inspired by the public React Bits Pro Arc Cursor, Horizon Bloom and Concave Carousel previews after their source-access gates were confirmed. These are project-authored effects; no Pro source, assets or dependencies are used.

The latest development pass follows the user's instruction to defer screenshot/security checks until the end. Its TypeScript/production build is checked; earlier screenshots and browser test results describe earlier revisions, not a new visual acceptance of this pass.
