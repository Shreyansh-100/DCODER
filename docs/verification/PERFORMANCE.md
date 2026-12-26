# Performance verification

Four stages are retained: `artifacts/before` is the initial implementation, `artifacts/pre-refinement` is the first redesign, `artifacts/refinement` records the cloud-terminal/native-stack refinement, and `artifacts/original-effects` contains the current original cursor, horizon and council wall. Historical local-inference artifacts do not describe the current architecture. Raw JSON files identify the measurements; later interaction tests may refresh individual screenshots.

## Idle before/after the original effects

Measured on 6 December 2026 with `scripts/profile.mjs`, local Chromium ANGLE/SwiftShader software rendering, the Vite development server, a 1.8-second warmup and 1.5-second idle sampling windows. No inference or token streaming ran during these samples.

| Viewport  | Prior idle p95 | Current idle p95 | Prior idle script work | Current idle script work |
| --------- | -------------: | ---------------: | ---------------------: | -----------------------: |
| 1440×900  |        16.7 ms |          16.7 ms |                 3.5 ms |                   8.5 ms |
| 1920×1080 |        16.7 ms |          16.8 ms |                 3.3 ms |                  10.4 ms |
| 768×1024  |        16.8 ms |          16.8 ms |                 4.8 ms |                  10.2 ms |
| 390×844   |        16.7 ms |          16.7 ms |                 3.3 ms |                  11.3 ms |

These are local scheduling measurements, not a universal hardware FPS guarantee. Scripting is total work during the 1.5-second window, rather than per-frame work. Small development-server samples vary; no reduction in idle scripting is claimed for this iteration. The original implementation's 50–83 ms idle p95 is retained in `artifacts/before/profile.json`.

## Active interaction and the optimization loop

The initial new-effects implementation exposed a real stutter during the combined cursor/background/CRT gesture. It was not accepted based on good idle results alone. Its raw trace remains in `effects-profile-initial.json`. Isolation runs in `effects-isolation.json` separated background compositing from the cursor and CRT.

| Scenario                                 | Median frame interval | p95 interval |
| ---------------------------------------- | --------------------: | -----------: |
| Initial combined desktop implementation  |               16.7 ms |     233.4 ms |
| Current desktop cursor + CRT interaction |               16.7 ms |      33.4 ms |
| Current background + cursor, CRT resting |               16.7 ms |      16.8 ms |
| Current coarse-touch context             |               16.7 ms |      16.8 ms |

The same three-second desktop pointer gesture is used before and after the optimization. The cursor upload surface is now a fixed **384×384 at DPR 1**, clipped to the viewport, rather than a full-window buffer. The background moves only its light source and holds still while the pointer manipulates the computer. The small CRT uses native DPR 1 with desktop antialiasing rather than oversampling to 1.5. These changes retain the intended appearance and remove competing large-surface work.

The desktop p95 remains above 16.7 ms on this software renderer; universal 60 FPS is not claimed. Its 16.7 ms median and roughly 33.4 ms p95 are comparable to the preceding CRT-only software-renderer sample. Physical GPUs and long sessions still need target-device checks. Coarse touch deliberately skips the arc, parallax and pointer rotation; its timing is not presented as a mobile GPU stress test.

After the current gesture, counters for the cursor, horizon and CRT remain unchanged across an additional 300 ms observation after settling. The arc is inactive; in the touch context the cursor/horizon frame counters are absent and the CRT renders once. `scripts/effects-profile.mjs` records these checks in `effects-profile.json`. The separate background gesture is recorded in `background-pointer-profile.json`.

## Scroll and council behavior

The prior native Home stack profile measured 16.7 ms median and 16.7–16.8 ms p95 at 1440×900 and 390×844 (`artifacts/refinement/scroll-profile.json`). No new scroll-speed improvement is claimed. Native scrolling, sticky slots, reduced-motion flow and the existing event/Lab stacks pass current browser checks.

The original council wall uses semantic DOM buttons, CSS perspective and frame-independent damping. It has no WebGL renderer or autoplay loop. It stops at rest and suspends offscreen, hidden or behind a member dialog. Actual Chromium touch input verified horizontal navigation and natural vertical page scrolling. Test-only imagery exercises the populated gallery; official roster data is still pending.

## Work avoided

- WebLLM and its browser worker were removed earlier. The old 5.9 MB library and 6.1 MB worker chunks remain absent; visitors fetch no model weights. The serverless endpoint is approximately 7.7 KiB before compression.
- The licensed CRT has seven material batches / 27,016 triangles. Its source was reduced from 1,056,244 to 797,244 bytes. Rendering stops at rest, offscreen, hidden and while the terminal is open.
- The horizon is original CSS with a complete static state. It adds no shader, renderer, remote asset or permanent animation loop.
- The bounded cursor is the only cursor effect; Magnet was removed. It uses no React state per frame, retains the native cursor, and skips text, inputs, selection, touch, forced colours and reduced motion.
- ScrollStack updates at most once per native scroll frame, with cached style writes. There is no wheel interception, snapping, extra scroll engine, continuous polling or offscreen animation loop.
- Terminal updates batch once per animation frame; inference runs server-side with bounded streaming, cancellation and a scripted fallback.

Production-runtime captures/checks are under `artifacts/original-effects/production-*`, with terminal captures alongside them. Screenshots were inspected on desktop and mobile. Local browser measurements do not cover deployed network conditions, provider latency, every GPU, thermal throttling or physical mobile devices. Live hosted inference and provider-account spending controls remain separate deployment setup requirements.

## Latest entry/loading revision

The later `artifacts/crt-entry-refinement` captures show removal of persistent terminal links, the CRT hover/focus hint and a slower, sparser six-second boot. These UI changes follow the original-effects measurements above; those measurements are not a boot-animation benchmark. The CRT still uses DPR 1 and the arc remains bounded at 384×384. Rain columns are spaced 38 px apart instead of 17 px, trails remain 6–11 glyphs instead of growing throughout the boot, and cached DPR-aware glyphs replace smeared frame accumulation. The wordmark changes at 100 ms intervals over about 1.4 seconds, then stops. No new continuous loop runs after loading.

## Current scroll-system changes (final profiling deferred)

The latest revision adds a single pinned Lenis 1.3.30 dependency for desktop wheel smoothing, with its idle-suspending auto RAF. It bypasses touch/coarse pointers and reduced motion, pauses for dialogs/boot/hidden tabs, and resets for keyboard/route navigation. Lab's two nested scroll areas have been removed; Home, Arena and Lab now use the same window-based sticky stack implementation with cached style writes, and no stack owns wheel smoothing or snapping. Home's wider deck uses only transform and opacity for its entrance/layering effects. No extra renderer, shader or continuous custom animation loop was introduced. Functional browser checks confirm interpolation and input behavior; final screenshot/performance profiling remains deferred as requested, and historical FPS numbers above must not be attributed to this revision.

Home’s subsequent revision removes its sticky stack entirely. Four intersection-triggered, one-shot side entrances use compositor transform/opacity animations, then cancel their animation effects and remain static. There is no per-scroll Home animation loop; the site-wide Lenis smoother and the other pages’ stacks remain unchanged.
