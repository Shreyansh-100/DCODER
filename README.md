# D_CODER

React / TypeScript / Vite website for D_CODER at Delhi Technological University. The visual reference document and latest UI/terminal revision supersede earlier provisional specifications. Existing `.agents/skills` remain unchanged.

The five pages (Home, Our DNA, Faculty, The Arena and The Lab) remain static. Only `POST /api/chat` runs a Cloudflare Worker, which streams Gemini replies through LangGraph. **WebLLM, its worker, model downloads and WebGPU requirements have been removed.**

## Run

Use Node 22.19 or newer for Wrangler and the build.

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

`dev:api` reads the local `.env`; Vite proxies `/api` to it. Without an enabled key, the retro terminal remains immediately usable through a friendly, clearly signalled canned-response fallback. It never asks the visitor to download anything or enable an engine. Local development uses in-memory rate counters; production uses Cloudflare bindings.

## Hosted chat setup

The local Worker has streamed a live Gemini reply. Production ships with `CHAT_ENABLED=false` until you add the Worker secret and review your provider quotas. See [DEPLOYMENT.md](DEPLOYMENT.md) for setup and deployment.

The endpoint defaults to `gemini-3.5-flash-lite` with a 768-token output limit. LangGraph prepares the conversation and opens the Gemini stream. The server controls the model through `GEMINI_MODEL`. Provider/model choice is invisible in the visitor interface. Conversation history exists only in frontend state and is sent to the endpoint as bounded plain-text turns. There is no application database, authentication, analytics or transcript logging. Provider data-handling policies still apply; this is no longer on-device processing.

Validation and controls: same-origin JSON POST only, 16 KiB request-body limit, up to nine alternating user-led messages, 1,200 characters per message and 4,800 characters total, fixed system prompt/model/token settings, six requests/minute per client and 60/minute site-wide per Cloudflare location, 25-second upstream timeout, 64 KiB response ceiling, abort propagation and generic non-leaking errors. The browser has a 30-second timeout and batches token updates once per animation frame.

## UI and motion

- Space Grotesk, Inter and IBM Plex Mono; black/gray surfaces and neon-blue detail.
- The compact CRT opens the terminal directly, with a small hover/focus hint. The sparse, sharp binary boot lasts seven seconds; opening headlines, their supporting copy and the wordmark use a 1.4-second decrypt reveal after it clears, preserving their final widths and blue emphasis.
- Four gray Home feature cards replace the old activity links and white DTU block. Each card has a restrained cyan edge and a direct page link.
- The white and blue React Bits LineSpiral starts with a 480,000-pixel cap and lowers resolution when frames consistently fall behind. It pauses during boot, dialogs and the robot walk, respects reduced motion and clears the transparent navigation.
- The council uses circular placement, spring settling and sampled momentum adapted from React Bits CircularCarousel. Faculty shows three profiles at a time using the same controls.
- All pages use one Lenis smoother for desktop wheel input; touch and reduced-motion scrolling stay native. Keyboard input cancels residual inertia, dialogs/boot pause the smoother, and route changes reset it.
- Home and both Lab work sections share alternating side entrances. Motion follows viewport position on every downward or upward pass, with a still reading area in the middle. Each card keeps its own normal-flow row without pinning, overlap or inner scroll areas. Lab cards share Home’s neutral gray surfaces, inset illustrations and split layouts. Expanded records use a translucent gray retro-futuristic console treatment with recognition/status, original illustrations and readable research/achievement narratives.
- The walking guardian enters on The Lab while page scrolling remains available. The spiral is visible immediately and pauses its motion during the robot walk; text animates during the walk. Reduced motion skips the robot, and Escape or a loading-failure timeout finishes its entrance.
- The normal browser cursor is active. The former custom GlowCursor is currently unmounted; its implementation remains available in source for a later change. The spiral's optional pointer interaction is limited to desktop content and excludes navigation, inputs and text selection.

## Site content

Edit the council, faculty, timeline, Lab projects and events in `src/data/`. The site shows five council profiles and six faculty profiles using supplied portraits. The Arena uses event photos where available and original illustrations for the two provisional programmes. The footer displays contact links once verified details are added to `src/data/society.ts`.

Older development fixtures use `example.com` and the non-deliverable email domain `dcoder.example`. Terminal commands `team`, `events` and `projects` now list the current supplied records. Edit the appropriate `src/data` files to maintain them; the original fixtures remain in `demo-content.ts` for reference.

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
