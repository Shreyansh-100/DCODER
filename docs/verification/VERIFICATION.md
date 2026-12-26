# Verification and handoff

## Deployment readiness · 26 December 2026

- The production build and Cloudflare Worker dry run passed on Node 22. The clean install reported zero npm advisories, and the static build contained no Gemini credential or provider endpoint.
- All 37 browser tests and seven API tests passed. Browser coverage spans 360 to 1440 px and includes touch, keyboard, reduced motion, terminal streaming and cancellation, and navigation without WebGL.
- All five routes returned 200 through the local Worker. Chromium screenshots and axe checks covered desktop, phone portrait and phone landscape. The tested pages and dialogs had no reported WCAG A or AA violations or horizontal overflow. Measured layout shift was 0.000 after reserving space for lazy routes, down from roughly 0.20 before the pass.
- The final software-rendered Chromium profile measured median Home scroll intervals of 33 ms at 1440 px and 17 ms at 390 px, down from roughly 167 ms and 50 ms in the initial run. These are local SwiftShader measurements. Physical-device frame rates were outside this check.
- A live Gemini reply streamed through the local Worker, and the terminal fallback worked under a simulated outage. The Cloudflare account still needs the Gemini secret and chat enabled for public inference. See [DEPLOYMENT.md](../../DEPLOYMENT.md).

## Earlier releases

Verified locally in Chromium on 6 December 2026. The latest user instructions supersede earlier local-WebGPU requirements. `Specs/` and `DCODER_CODEX_VISUAL_REFERENCE.html` take precedence over skill guidance; those sources and `.agents/` were preserved.

## Implemented and checked

- All four routes retain their page structure, black/off-white/cyan palette and self-hosted Space Grotesk, Inter and IBM Plex Mono. Display type was reduced approximately 12.5%; body and metadata were preserved. Redundant interaction instructions, architecture labels and decorative section numbers were removed.
- Original open-source React Bits implementations were inspected before adaptation, including ScrollStack and the earlier Magnet effect. Magnet was subsequently replaced by an original arc trail. Home's main sections, Arena's paired event collections and Lab's archive/project collections now stack using native scrolling. Typography, white affiliation band, event imagery and editorial rows keep distinct compositions. Reduced motion and keyboard focus restore ordinary document flow. Source and licence details are in `THIRD_PARTY_NOTICES.md`.
- One original cyan arc trail runs only on fine pointers while moving/retracting. The native pointer remains visible; text, inputs, keyboard, selection, touch, forced colours and reduced motion retain ordinary behavior. A single bounded 384×384 DPR-1 2D canvas is used; no cursor WebGL renderer or competing scroll engine is present.
- An original CSS horizon atmosphere sits behind page introductions, with small demand-driven light-source parallax that holds still during CRT manipulation. It settles at rest and stops offscreen/hidden. The white affiliation section remains unchanged. Core Council now uses an original concave DOM/CSS portrait wall with damped drag/navigation, native vertical scrolling and the existing dossier dialog.
- The licensed graphite CRT/keyboard uses interpolated, frame-independent pointer damping. Rendering stops after settling, offscreen, in hidden tabs and while the terminal is open. Missing WebGL retains an accessible terminal button. The licensed skeletal guardian uses its walk clip and a sword attached to the actual hand bone; scroll removes it and reduced motion omits it.
- The terminal opens with its input ready. WebLLM, model-download code and the local inference worker were removed. `/api/chat` streams hosted Groq responses; frontend state holds bounded conversation history. Stop/close abort requests. The sarcastic scripted fallback handles unavailable services and quotas without architecture labels.
- The server fixes its model, system prompt, completion-token ceiling and provider URL. Same-origin JSON validation, bounded body/history/output, required per-client and site rate bindings, timeouts, abort propagation and sanitised errors are implemented. Secrets remain server-side. No database, authentication or application transcript logging was added.

## Automated results

| Check                                                          | Result                                                                                                                            |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Strict frontend and full server TypeScript checks              | Passed                                                                                                                            |
| Production Vite build                                          | Passed; no WebLLM/model-download chunks                                                                                           |
| Playwright browser suite                                       | 26 tests passed in the complete run; one additional touch-swipe test passed separately                                            |
| Endpoint tests against the real handler with injected upstream | 6 tests passed                                                                                                                    |
| Cloudflare Worker dry-run bundle/config validation             | Passed; approximately 7.7 KiB endpoint bundle                                                                                     |
| Native local Cloudflare assets and bindings                    | Four routes returned 200; six disabled-chat requests returned 503 and the seventh returned 429                                    |
| Production-runtime browser check                               | Four routes at 1440 and 390 px returned 200, without overflow or page errors; actual disabled-cloud fallback worked at both sizes |

The browser suite covers 360, 390, 768, 1024 and 1440 px layouts; six-second/session-scoped boot, Escape and reduced motion; mobile navigation; dialog focus/scroll restoration; real CRT pointer response and idle suspension; missing-WebGL fallback; guardian cleanup; cloud SSE streaming and cancellation without accessing GPU APIs; quota fallback and recovery; natural overlapping stacks; keyboard/reduced-motion flow; arc-trail suspension, horizon suspension and coarse-touch behavior. Record dialogs and populated event/Lab stacks use visibly labelled test-only fixtures, never production records. A targeted four-test terminal/cloud rerun also passed after the final input-focus and error-message refinements.

Server tests cover streaming and fixed provider settings, roles/size/extra-field rejection, origin/method/content type, both rate bindings and fail-closed behavior, provider/quota error sanitisation and upstream cancellation. Mocked SSE proves transport/UI behavior; it does not prove live provider access.

## Rendered and performance evidence

Actual before/after screenshots were inspected, including desktop/mobile Home, Our DNA, The Arena, The Lab, terminal dialogs and populated test-only stacking layouts. Current native Cloudflare runtime captures are `artifacts/original-effects/production-*.png` and `terminal-*.png`; their checks are recorded in `production-check.json`. Reduced motion was used for reliable full-page production captures; active stacks were separately captured and exercised with motion enabled.

`artifacts/before` preserves the original implementation, `artifacts/pre-refinement` the preceding redesign, `artifacts/refinement` the cloud-terminal refinement, and `artifacts/original-effects` the current result. Original React Bits sources and the reference document's illustrations/external sites were reviewed. Some external reference experiences were limited by loaders/browser support or capture timeouts; no claim is made that every external animation completed locally. Reference captures are research evidence, not website assets.

The preceding refinement's idle samples showed approximately 16.7 ms p95 frame scheduling across four viewports, with lower idle script work than the earlier version. Continuous Home stack scrolling measured 16.7 ms median and 16.7–16.8 ms p95 on desktop/mobile in this run. The original implementation's idle p95 was 50–83 ms. These Chromium software-renderer samples are local measurements, not a universal 60 FPS guarantee. See `PERFORMANCE.md` and the raw JSON for methods and limitations.

## Subsequent computer and terminal refinement

The subsequent computer/terminal refinement reduces the CRT container to 400×365 px on desktop and 250×255 px on mobile. The terminal now follows the supplied command-window reference: black screen, neon-blue monospace output, Windows-style visitor prompt and a block caret that follows text editing. The small CRT uses the same screen language. Desktop/mobile captures and caret, selection, long-input and overflow checks are stored in `artifacts/terminal-refinement`. Seven relevant browser tests were rerun, covering terminal/cloud/fallback, focus, pointer damping, idle rendering and touch. A focus timing defect after replies/cancellation was corrected by focusing after the input is re-enabled.

## Remaining setup and limits

1. **Live cloud inference:** no authenticated Groq/Cloudflare account or secret was available. Successful live generation, live-provider interruption and account-level spending controls are unverified. `CHAT_ENABLED=false` ships deliberately. `DEPLOYMENT.md` gives server-side secret, provider budget/quota and enablement steps. Application rate limits are approximate per Cloudflare location, not a global monetary cap. The terminal's scripted fallback is available now.
2. **Official content:** approved logo/copy, history, council roster/photos, event records/media, achievements/research/projects and contact destinations are still missing. Public arrays remain empty rather than inventing facts. Their populated UI is implemented and tested with fixtures.
3. **Deployment and devices:** no public deployment or commit was performed. Native local Cloudflare routing was verified, but deployed HTTPS/CDN behavior, real provider latency, physical GPUs, mobile operating-system keyboards and real screen readers still need checks on their target environments. Mobile verification here uses Chromium viewport/touch emulation.
4. **Skill resource:** `.agents/skills/no-ai-design-slop/ARTICLE.md` is absent. The available `SKILL.md`, `editorial-tech` and applicable `build-awwwards-quality-sites` guidance were applied while preserving specification precedence.

Historical local-inference artifacts are retained only as before evidence and do not describe the current architecture. Current setup instructions are in `README.md` and `DEPLOYMENT.md`; current assets and licences are in `ASSET_CREDITS.md` and `THIRD_PARTY_NOTICES.md`.

## Original reference-inspired effects

After the three Pro source-access gates were confirmed, the user explicitly selected original implementations inspired by their public previews. These are now implemented; none is represented as a licensed React Bits Pro component. No gated source, preview image or shader was incorporated.

| Reference concept                                                              | Original implementation                          | Result                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Arc Cursor](https://pro.reactbits.dev/docs/components/arc-cursor)             | `src/components/ArcCursor.tsx`                   | Cyan electric trail, native pointer retained, text/input/selection bypass, touch/reduced-motion omission, bounded lifetime and idle/hidden cleanup. Replaces Magnet.                                              |
| [Horizon Bloom](https://pro.reactbits.dev/docs/components/horizon-bloom)       | `src/components/HorizonBloom.tsx`                | CSS planet rim, atmosphere and a soft cyan light source behind introductions. Demand-only parallax; no extra WebGL renderer, starfield or perpetual animation.                                                    |
| [Concave Carousel](https://pro.reactbits.dev/docs/components/concave-carousel) | `src/components/CouncilCarousel.tsx` on `/about` | DOM/CSS concave portrait wall, damped horizontal drag, previous/next, roving keyboard focus, member dossiers, native wheel/vertical touch scrolling, reduced-motion direct updates and idle/offscreen suspension. |

Desktop/mobile fixture screenshots exposed overlapping side portraits and names on mobile. Increasing the curve radius corrected the spacing before final verification. Five-record test galleries exercise image loading, wraparound, dossiers, keyboard focus, drag and reduced motion. Clearly labelled abstract test images are not society records and are never shipped. The public council section preserves its roster-empty state until official member data/photos arrive.

The complete 26-test regression run passed, followed by a separate real Chromium touch-input test confirming horizontal council navigation, preserved vertical page scrolling and omission of the arc on coarse touch. TypeScript and the production build also pass. Current captures/raw measurements are under `artifacts/original-effects`; source-access research is under `artifacts/reference-arc`, `artifacts/reference-horizon` and `artifacts/reference-council`.

The first combined active-motion profile exposed a desktop p95 of 233.4 ms despite good idle results. It was corrected before completion: the cursor now uses a bounded 384×384 drawing surface, the background light holds still while the CRT is manipulated, and the compact CRT renders at native DPR 1. The final desktop active sample is 16.7 ms median / 33.4 ms p95 on software rendering; background/cursor motion alone is 16.8 ms p95. All animation counters stop at rest. The final 13 relevant browser tests passed after these changes, including all five responsive widths, cursor/CRT behavior, horizon suspension, council dossiers/drag and real Chromium touch input. Refreshed production-runtime checks again returned 200 on all four routes at desktop/mobile sizes without overflow or page errors, and the terminal fallback remains functional. Current idle p95 is 16.7–16.8 ms across four viewports. See `PERFORMANCE.md` for methods and the physical-device limits; no universal 60 FPS claim is made.

## Latest CRT entry and loading refinement

The visible “Meet the machine” and “Enter terminal” links were removed. The CRT itself is now the accessible `Open terminal` button, with a small neon-blue “Click me” hint on hover/keyboard focus and immediate tap-to-open behavior on touch. Its pointer damping, keyboard focus restoration, graphics fallback and hosted-stream/fallback paths remain functional.

The binary boot now lasts six seconds, with steady 50–105 px/s movement, 38 px column spacing and fixed 6–11 digit trails. This replaces the previous fast acceleration and growing trail density. Glyphs are cached at device resolution up to DPR 2, drawn at integer positions and redrawn without accumulated ghost trails. The wordmark reveals over approximately 1.4 seconds after the boot clears, with a reserved final-text footprint so the title and blue dot do not jump. Reduced motion and Escape/session skip remain available.

Eleven relevant browser tests passed, followed by a three-test rerun after fixing a first-RAF timestamp edge case. The boot test now checks actual visible glyph pixels and uncaught errors, alongside duration/session handling. High-DPI desktop/mobile captures and entry checks are in `artifacts/crt-entry-refinement`; all four production routes were refreshed there as well. This revision changes the former five-second boot timing explicitly in response to the user's slower-animation request; the original specifications remain preserved.

## Latest development steering — visual/security review deferred

The subsequent user request authorizes populated demo content and changes the council to a circular carousel while preserving its card faces and member dossier. Demo records and all detail branches were exercised at desktop/mobile sizes before the latest steering. The newest pass replaces the Home layout with four gray/cyan feature cards, removes the white affiliation block and activity links, replaces Horizon Bloom with the official public LightRays component and the supplied ray settings, extends the arc across text and containers, moves the guardian to The Lab with a temporary scroll lock, and uses the official contained ScrollStack for active Lab projects.

Only compilation/build verification is performed for this newest pass. The user explicitly requested that screenshot and security checks wait until the end of development. Earlier visual captures, performance figures and browser results do not establish acceptance of these newest changes. The final browser suite needs the new Home, background and guardian expectations when end-of-development verification is performed.

## Lab and navigation repair

Navigation links and the wordmark now use bright off-white text on a solid dark header, with cyan active, hover and focus states. The Lab robot overlay is portalled to the body so route transforms cannot change its fixed positioning. Animation completion, Escape, rendering failure and context loss release the scroll lock. Project stack pin offsets adapt to the panel height; reduced motion uses ordinary card flow with a short end spacer. The stack shading variable now matches its CSS.

Validation: production build and TypeScript checks passed. DOM-only Chromium checks passed at 1440px and 390px widths with 640px viewport height: last project cards fit the scroll panel, project dialogs open, and there is no horizontal overflow under reduced motion. Normal-motion stacks and project dialogs also passed at both widths. A separate normal-motion robot run confirmed its parent is BODY, the overlay completes, both overflow locks clear, and page scrolling resumes. No page errors were reported in the reduced-motion runs. Screenshots, performance profiling and security checks remain deferred to the end of development as requested.

## Consistent card widths, page gutters and navigation

All current-project cards use the Aura-inspired code window, populated with each project's own title. Cards fill their stack slots with equal side insets. The shared page gutter also bounds Home cards, navigation and footer; large screens retain a centered 1600px content area inside full-width section backgrounds. The story timeline is centered, and paired Arena cards align along their top edges. Typography, council cards and detail dialogs retain their established treatments.

Navigation now has a full-width opaque dark surface, sticky positioning, evenly sized desktop links, brighter selected states and an explicit mobile menu control. Escape closes the menu and restores focus; clicks outside the header dismiss it. DOM-only Chromium checks passed for all four routes at 390, 768, 1440 and 1920px widths: symmetrical section bounds/padding, no horizontal overflow, full-width sticky header, all Lab code previews and working project dialogs. Mobile menu visibility, Escape and outside dismissal passed. Production build and TypeScript checks passed. Screenshot, performance and security acceptance remain deferred to the end of development.

## Open surfaces and full-width Lab revision

Latest direction supersedes the prior sticky dark navbar and inset project panel: header is transparent and scrolls with the page; desktop link backgrounds are removed. The mobile dropdown retains an opaque black surface for readable links. Extra outer Home/project-card borders, the project-panel border and the inset code-window perimeter are removed. Internal editor dividers and accessibility focus outlines remain.

The Lab's current-project panel and all four cards now span the viewport. On desktop the code window and project copy share a two-column composition; narrower screens use vertical flow. The heading has no forced line break. Build/type checks passed. DOM-only checks at 390, 768 and 1440px confirmed viewport-width project cards/panel, zero card perimeter borders, a transparent header, no horizontal page overflow and working detail dialogs for every project. Screenshot/security checks remain deferred.

## Visible preview-commentary removal

Removed the site-wide preview banner, footer disclaimer, profile/event/project annotations, preview qualifiers in dates, biographies, descriptions and contributor names, and testing commentary in terminal commands. Link labels and accessible image descriptions now use ordinary content names. Regenerated all 23 SVG illustrations without preview-caption annotations. Internal development provenance, stable record identifiers and reserved example destinations are retained; no data records were verified by this copy edit. The unregistered DOI placeholder was removed.

Production build/type checks passed. DOM-only checks passed on all four routes at 390px and 1440px: no visible standalone demo/sample/fictional/placeholder terms, working terminal about/team/events/projects commands, council detail, every event detail and every Lab archive/project dialog. Browser runs reported no page errors. Screenshot and security checks remain deferred.

## Arena image/title composition

Arena cards now place each event title directly over its blurred cover image. A clipped image container, slight image overscan and a dark gradient keep edges clean and white titles readable. Category, date and description remain beneath the image. Detail-dialog images remain sharp. No animated blur or additional rendering loop was added.

Build/type checks passed. DOM-only Chromium checks at 390px and 1440px verified all eight blurred card covers, overlaid title bounds, all event dialogs and the Workshop filter. Screenshot and security checks remain deferred.


## Seven-second Matrix intro

The boot now lasts seven seconds. Rain speed scales with viewport height so streams traverse the page within that interval, with mild variation. Existing 38px column spacing and short 6–11 glyph trails retain low density and sharp rendering. The timing expectation in the existing boot test was updated. Build/type checks passed; DOM timing runs at 390px and 1440px observed approximately 7.15 seconds and confirmed content unlocks. No screenshots or security checks were run.

## Accumulating binary fill

The rain now fills sparse, fixed positions from top to bottom. Each glyph is drawn once and stays visible; there is no per-frame canvas clearing, wrapping or trail decay. Columns retain 38px spacing with 32px row spacing. Height-aware progression completes before the final fade of the seven-second intro. Resizing rebuilds the field at its elapsed progress; Escape, reduced-motion and session skip remain available. Build/type checks passed.

## Student and faculty council carousels

The Our DNA council section contains adjacent Student and Faculty groups using separate instances of the same circular carousel. Below 900px they stack vertically. Each has its own accessible carousel name, navigation index and keyboard/drag behavior; both open the existing member dossier and pause while it is open. The seven student profiles remain unchanged. Three development faculty profiles and three original abstract portrait illustrations were added, bringing local illustration assets to 26; faculty content still requires an approved roster before publication.

Build/type checks passed. DOM-only Chromium checks at 390px and 1440px passed for layout, independent controls, student and faculty detail dialogs, and no horizontal overflow or page errors. No screenshot or security checks were run.

The paired Student/Faculty change was reverted at the user's request. Our DNA again has one full-width Core council carousel with the original seven profiles. Faculty development records, extra portrait assets and paired-layout styles were removed. Build/type checks passed.


## Standalone Faculty page

Added a lazy-loaded `/faculty` page with a matching split hero, a full-width mentor carousel and the existing expanded profile treatment. The navbar and footer include Faculty; the document title follows the route. Our DNA retains its single student council carousel. Shared profile markup lives in `MemberProfile.tsx`; separate typed faculty records live in `src/data/faculty.ts`. Three development profiles and abstract portraits are provided for testing and still require an approved roster before publication.

Build/type checks passed. DOM-only checks at 390, 701, 768, 1024, 1101, 1440 and 1920px verified the route, five-link navigation, hero text separation and no horizontal overflow. At mobile and desktop widths all faculty profiles opened with loaded portraits, navigation between Faculty and Our DNA worked, the document title updated, and DNA retained exactly one carousel with seven profiles. No page errors were reported. Screenshots and security checks remain deferred.


## Lab light entrance after the guardian

Guardian completion now updates an explicit Lab entrance state. The global light waits for that state, including when navigating back to The Lab, then appears through a 1.8-second eased opacity transition. Rendering stays paused while the robot is active. Failure, Escape and reduced-motion paths release the same state; reduced motion shows the light immediately without a transition.

Build/type checks passed. DOM/computed-style checks verified hidden light during the robot, intermediate and final opacity after completion, reset and fade on route revisit, Escape completion and reduced-motion behavior. Screenshot and security checks remain deferred.

## React Bits Card Swap on Faculty

Replaced the Faculty circular carousel with the inspected original React Bits CardSwap source and custom portrait/name/role cards. The source spring integration, fitted 3D stack, drag/fling and four-second interval are retained. Manual previous/next, keyboard navigation, Enter/Space profile activation and a visible autoplay pause control are provided. Hover/focus, hidden tabs, offscreen content and open profiles pause appropriate work. Reduced motion disables autoplay/parallax/drag and switches cards immediately. Existing expanded faculty profiles and the DNA council carousel are preserved. Unused stock-image/icon defaults were removed, so no new dependencies were installed. Source attribution is in THIRD_PARTY_NOTICES.md.

Build/type checks passed. DOM-only checks at 390px and 1440px verified all profile dialogs, manual cycling, keyboard controls, fitted front-card bounds and no horizontal overflow. Normal-motion checks verified the timed swap, pause control and profile activation; drag-to-swap did not open a profile accidentally. A mobile touch-emulation tap opened the faculty profile. Screenshot, security and final performance checks remain deferred.

## Blank start and bottom-up rain accumulation

The Matrix intro now starts blank, releases individual falling digits from above, and lands them on successive rows from the bottom upward. Staggered releases replace the previous whole-column motion, which made all rows settle together. Settled digits remain visible; sparse column/row spacing and the seven-second intro are preserved. Each column completes before the final fade.

Build/type checks passed. Canvas-call instrumentation at 390px and 1440px verified a blank initial interval, an early stable pile confined to the bottom half, a larger pile later, and all final rows filled. No screenshots or security checks were run.


## Supplied council/faculty imagery and website logo

Wired the three role-labelled student photos, all five faculty images and the supplied logo from `ref/`. Served copies reside under `public/assets/council`, `faculty` and `brand`. The logo appears in both brand links and the favicon/touch icon. Student and faculty data are now directly editable, with neutral role/number labels rather than attributing former fictional identities to supplied photos. Empty biography/branch fields do not render filler headings. Optional photo position/fit fields allow per-image presentation. The original files remain unchanged.

Build/type checks passed. DOM-only checks at 390, 701, 768, 1024, 1281 and 1440px confirmed supplied image loading, both logo instances, favicon wiring, no horizontal overflow and no logo/navigation overlap. At mobile/desktop widths, all five faculty profiles and all three student profiles opened with the correct supplied images; empty biography headings stayed absent. No page errors were reported. Screenshot/security checks remain deferred.

## Expanded profile content and opening headline colors

Added editable placeholder biographies and affiliation text to all three student and five faculty records. Supplied photos and neutral name/role labels remain; the descriptions are development copy for later editing, not verified biographies. Existing expanded profile views display the content through their Who I am section.

Opening headline text is now white across all five pages, with neon-blue emphasis on Build (Home), curiosity (Our DNA), arena (The Arena), making (The Lab) and Possibility (Faculty). Previous gray/outline treatment is removed only from these opening headlines; wordmark spacing and decorative glyph sizing are retained.

Build/type checks passed. DOM/computed-style checks at 390px and 1440px verified white headline text, blue emphasis, no horizontal overflow and populated affiliation/biography content in every student/faculty profile dialog. Screenshot and security checks remain deferred.

## Decrypt animation for all opening headlines

Reused the existing D_CODER DecryptedText component for the opening headings on Our DNA, The Arena, The Lab and Faculty, plus the Home tagline. All segments share a 1.4-second reveal, retain their white/blue colors and reserve final text dimensions. Generic short segments no longer inherit the wordmark's minimum width. Accessible heading names stay constant; the scrambled layer is hidden from assistive technology. Animations wait for the Matrix boot, and Lab headings additionally wait for the guardian entrance. Reduced motion shows final text immediately.

Build/type checks passed. DOM checks at 390px and 1440px verified animated and completed text on all five routes, unchanged headline dimensions, preserved neon-blue emphasis and no horizontal overflow. Checks also passed for all five reduced-motion routes and a fresh visit waiting for the Matrix intro before revealing. Screenshot and security checks remain deferred.

Lab headline timing was adjusted: decrypt text now starts while the robot is walking, with only the Matrix boot remaining a gate. The background light still waits for guardian completion. Build/type checks passed; a DOM timing check confirmed the headline completed while the guardian remained active and light opacity remained zero.


## Updated student council folder

The updated local folder contains Treasurer and Joint Treasurer photos in addition to the original three roles. Added both entries, supplied photographs and editable placeholder biographies to `src/data/council.ts`. Refreshed all five deployable portrait copies from the local folder; names remain role labels for manual editing. Build/type checks passed. DOM-only checks at 390px and 1440px verified all five photos, each expanded profile, the two new image mappings, carousel wraparound and no horizontal overflow. Screenshot/security checks remain deferred.


## Supporting intro copy reveal

Applied the existing 1.4-second decrypt animation to both supporting intro paragraphs on all five pages. Multiline text uses fixed-width word slots to retain the final line wrapping, with one timer per paragraph and direct DOM updates. Screen readers receive the complete static paragraph once; the visual scramble is hidden from assistive technology. Visible copy starts alongside the headline, including during the Lab robot walk, while Matrix boot gating and reduced-motion behavior are preserved.

Build/type checks passed. DOM checks at 390px and 1440px confirmed animation, exact final text, unchanged paragraph width/height, no horizontal overflow and copy completion while the guardian was still active on The Lab. All five reduced-motion routes showed complete text immediately. Screenshot/security checks remain deferred.

## Faculty returns to three-card horizontal navigation

Replaced the active Faculty Card Swap with a horizontal three-card layout using the existing council carousel's spring, drag and keyboard navigation. A centered profile and its two neighbors remain visible at rest on desktop/tablet; mobile retains a full readable center card and side previews. All five supplied faculty images, editable profile content and expanded dialogs remain. DNA retains its existing circular layout. No autoplay or stacked-card animation remains active on Faculty.

Build/type checks passed. DOM-only checks at 390, 768 and 1440px verified three visible cards, desktop/tablet card bounds, forward/backward cycling through all five profiles, loaded dialog photos, no horizontal overflow and unchanged DNA layout. Screenshot/security checks remain deferred.

## Home CRT and introduction swap

Moved the CRT above the supporting introduction within the Home right-hand column. The copy now aligns to the computer's 400px desktop width, with a smaller balanced lead, 16px body text, tighter paragraph spacing and responsive gaps. Refined the hero column proportions and vertical padding; the brand/tagline hierarchy, compact mobile CRT, paragraph reveals and terminal entry remain.

Build/type checks passed. DOM checks at 360, 390, 640, 768, 1024, 1440 and 1920px verified computer-before-copy ordering, spacing, headline separation and no horizontal overflow. At mobile and desktop widths, terminal opening, help command and Escape closing also passed. Screenshot/security checks remain deferred.


## Scrollable Lab entrance and matching past/current card stacks

Removed all body/root overflow changes from Guardian, so the page remains scrollable throughout its walk and its completion cannot interfere with modal scroll locking. Robot timing, Escape/failure cleanup and the subsequent light reveal remain. Extracted `LabProjectStack.tsx` so the five archive records and four current projects use the same full-width code-window cards and contained React Bits stack. Archive cards use warm charcoal/amber/olive colors; current cards retain their neutral/purple reference palette. Archive type, date, outcome and expanded-record functionality are preserved.

Build/type checks passed. A normal-motion wheel check verified page scrolling while the robot remained active; a detail dialog retained its own scroll lock after the robot completed. DOM-only checks at 390px and 1440px verified both stack counts, all nine record dialogs, distinct computed palettes, access to the final cards and no horizontal overflow. Screenshot/security checks remain deferred.

## Aura-inspired cards for all four Home destinations

Applied the supplied Aura 22241D preview-window design to all four Home cards, retaining the native window scroll stack and original destination copy/links. Each centered card is capped at 672px with a dark inset interface preview and content below. The previews differ by destination: council portraits, event rows, project columns and collaboration tiles. Previews are decorative for assistive technology; actual card content and links remain accessible. Existing hero, CRT, terminal and intro animations are unchanged. Source attribution is in ASSET_CREDITS.md.

Build/type checks passed. DOM checks at 360, 390, 768, 1440 and 1920px verified all four preview windows, symmetrical bounds, contained preview frames, content order and no horizontal overflow. At mobile and desktop widths every card link reached its expected page, and the terminal still opened and closed. Screenshot/security checks remain deferred.

## Matching Lab section structure and backgrounds

Current work now uses the same section structure, heading treatment, padding, plain background and warm-charcoal card/window surfaces as the archive. Removed its separate blueprint grid and wrapped heading layout. Current work uses muted lavender accents and syntax; past work retains amber accents. The shared stack component and all record interactions remain.

Build/type checks passed. DOM/computed-style checks at 390px and 1440px confirmed matching section structure, background, heading spacing/font and card/window surfaces, distinct accent colors, no horizontal overflow and working first/last detail records in each stack. Screenshot/security checks remain deferred.

## Unified smooth page scrolling and expanded stacks

Added one Lenis 1.3.30 instance for fine-pointer desktop wheel input across all five routes. Compared the current Lenis and Locomotive implementations; direct Lenis supplies the needed smoothing without another motion framework. Touch/coarse pointers and reduced-motion users retain native scrolling. The smoother pauses for boot/modal/hidden states, drops inertia for keyboard navigation, resets on route changes, and cleans up on preference changes/unmount. Fresh document dimensions avoid stale limits while lazy-loaded pages appear. The package's own demand-driven RAF stops when idle. No second window scroll engine is installed.

Home now uses a wider two-column card composition on desktop, generous responsive spacing, staggered horizontal placement, modest entrance rotation and layered scale/dimming. Mobile retains readable vertical cards and natural touch flow. Lab no longer has two contained scrollports: both work groups use the same native-window stack component and main-page smoother. Larger card spacing/pin separation make the transitions consistent. Completed work is warm amber-brown; current work is cool blue-green. All data, links and expanded views remain.

Build/type checks passed. Browser/DOM checks verified progressive eased wheel positions on all five desktop routes, continuous Lab page scrolling over cards, separate palettes, modal background locking, clean route reset, native coarse-pointer/reduced-motion behavior, both Lab final-record dialogs and Home's four-card layout. A fresh Matrix entry correctly blocked scrolling then resumed it; keyboard input and switching reduced motion at runtime passed. Home preview geometry was contained at 390, 768, 1024, 1440 and 1920px. Normal-motion spread geometry and last-card navigation passed at 1000, 1024, 1440 and 1920px. No horizontal overflow was reported. Screenshots, security checks and final performance profiling remain deferred; prior performance figures do not describe this newest pass.


## Home cards enter alternately and settle independently

Removed the Home ScrollStack and its pinning, scaling and overlap behavior. Cards now enter right/left/right/left once as they reach the viewport, using 900ms transform/opacity animations, then remain in independent normal-flow rows. Desktop final positions alternate across the page; mobile cards center for readability while retaining alternating entrance directions. Existing preview designs, copy and links remain. Animation effects are cancelled after settling, reduced motion reveals everything immediately, and keyboard focus can reveal a card without waiting.

Build/type checks passed. DOM/animation instrumentation at 390px and 1440px verified all four entrance directions, one animation per card, final opacity/transform, unchanged document position during subsequent scrolling, no overlapping cards, no horizontal overflow and working final-card navigation. Reduced-motion cards were all immediately visible without animations. Screenshot/security checks remain deferred.


## Updated faculty folder

Added `ref/faculty/11.jpg` and `22.jpg` as Faculty 06 and Faculty 07, with editable role/biography fields and explicit source-file comments. Refreshed all seven deployable faculty image copies from the updated local directory. The horizontal carousel still shows three cards at a time and cycles through all seven records. Build/type checks passed. DOM checks at 390px and 1440px verified the count, three-card visibility, wraparound, both new supplied images, expanded placeholder content and no horizontal overflow. Screenshot/security checks remain deferred.

## Lab side entrances and public GlowCursor

Both Lab sections now use the same shared `SideEntrance` helper as Home. All nine cards enter alternately from the right and left over 900ms and settle in separate normal-flow rows. There is no pinning, overlap or inner scrollport. Desktop alignment alternates; mobile cards center. Existing code-window previews, amber archive/blue-green current palettes and expanded records are preserved.

The public React Bits GlowCursor source replaces the mounted Arc cursor, using the requested color, intensity, width, linger, glow, click burst and dark theme. A capped-resolution low-quality simulation limits GPU work. The overlay follows open dialogs into the browser top layer, stops when idle, preserves the native pointer and pauses the background shader while active. Touch, reduced motion, forced colors, inputs and selected text suppress the effect.

Production build/type checks passed. DOM/animation checks at 390px and 1440px verified all nine Lab entrance directions, final opacity/transform, stable document positions, separation, distinct palettes, no horizontal overflow and the final record dialog. Reduced-motion cards appeared immediately. WebGL checks verified an active, error-free cursor context, one overlay per route, input exclusion, touch/reduced-motion/forced-color disabling, active overlay inside a project dialog, idle sleep and return to the body after closing. No browser page errors occurred. Screenshots, security checks and final performance profiling remain deferred as requested; this pass does not claim visual or performance acceptance.

## Repeatable bidirectional side motion

Home and both Lab sections now derive side offset and opacity from viewport position instead of playing a once-only timed entrance. Cards arrive from their alternating sides, remain still in a central reading area, then retreat toward the same side as they leave either viewport edge. Reversing the scroll reverses the effect on every pass. Normal document positions, palettes and record controls remain unchanged. Passive scroll events schedule at most one update per frame per nearby card; IntersectionObserver suspends off-screen updates and ResizeObserver refreshes geometry after layout changes. Keyboard-focused cards stay fully visible and reduced motion removes the effect.

Production build/type checks passed. DOM checks at 390px and 1440px on Home and Lab verified repeated downward/upward passes, reversible offsets and opacity, alternating sides, a fully settled reading area, stable document positions and no horizontal overflow. Reduced motion, runtime preference changes and keyboard visibility passed with no browser page errors. Screenshots, security checks and final performance profiling remain deferred.

## Supplied Our DNA timeline

Replaced placeholder history with the user's seven milestones (2018, 2019, 2020, 2022, 2025, 2026 and Present), preserving the supplied titles and descriptions. History now lives directly in `src/data/history.ts` independently of the demo flag. The section heading reads “The Journey So Far”; the alternating desktop layout and single-column mobile layout remain.

Production build/type checks passed. DOM checks at 1440px and 390px confirmed all seven ordered dates/titles, populated descriptions, removal of placeholder timeline images, alternating desktop alignment, mobile alignment and no horizontal overflow. Screenshot/security checks remain deferred.

## Uiverse cards for the timeline

Adapted the user-supplied ilkhoeri terminal card into a scoped `TimelineCard` component for all seven milestones. The frosted outer frame, inset terminal, original pink command accent, eight-second stepped typing, blinking caret and clipboard morph remain. Full milestone headings/descriptions stay readable while the decorative command animates. Copy buttons support mouse and keyboard with actual clipboard text, success feedback and a meaningful failure message. Source/license comments and third-party notices are retained. Desktop left/right alignment and mobile flow remain.

Production build/type checks passed. DOM/interaction checks at 1440px, 390px and 360px verified all seven cards, dates, alternating/single-column alignment, frame styling, contained text, no horizontal overflow, first/last clipboard content, keyboard activation, clipboard failure feedback and reduced-motion behavior. A normal-motion check verified the eight-second typing animation runs in view and pauses off-screen. Screenshot/security checks remain deferred.

## Home CRT above the wordmark

Moved the computer above D_CODER in the left hero column, with the introduction in the right column. Its box is now 320×220px on desktop and 280×190px on mobile; the canvas uses the full compact box. Centered the brand composition, adjusted responsive wordmark sizing, and split the introduction into three readable paragraphs while fixing its run-on punctuation. Mobile stacks the introduction beneath the brand.

Production build/type checks passed. DOM geometry checks at 360, 390, 700, 768, 1000, 1440 and 1920px verified the computer stays above the wordmark, desktop copy is on the right, mobile copy is below, the canvas fits, and there is no horizontal overflow. The terminal opened and closed at 390px and 1440px with no page errors. Screenshot/security checks remain deferred.

## Home introduction alignment and wordmark refinement

Lowered the desktop introduction so its first paragraph begins at the same height as the D_CODER wordmark, using the computer's shared height/gap variables. Mobile retains natural stacked spacing. Refined the wordmark with a 650 font weight, tighter tracking, a blue underscore with restrained glow, and a smaller blue period. White letterforms, accessible name and decrypt animation remain.

Build/type checks passed. DOM checks at 360, 390, 700, 768, 1000, 1440 and 1920px confirmed desktop title/copy alignment, mobile flow, contained wordmark, blue accents and no horizontal overflow. Normal-motion decrypt completion and the accessible name passed without page errors. Screenshot/security checks remain deferred.

## Content-specific Home illustrations and six-line descriptions

Replaced each Home card's generic board preview with a distinct original SVG illustration matching its topic: connected learning, technical events, research/prototyping and peer collaboration. The collaboration scene uses supplied council photos. Retained the inset-window design, card titles, four destination links and existing alternating scroll effect. Replaced long descriptions with six concise, intentionally broken lines each; all text remains visible without clamping or truncation.

Build/type checks passed. DOM checks at 320, 360, 390, 700, 768, 1000, 1440 and 1920px confirmed all four illustrations are visible and contained, every description renders exactly six lines, and no horizontal overflow occurs. All three photo assets loaded, the four destination URLs remain correct, and no page errors occurred. Screenshot/security checks remain deferred.

## Flowing Home card paragraphs and portrait-free Culture art

Replaced the Culture portraits with an original SVG composition of a shared laptop, conversation bubbles, two collaborating pointers and a coffee cup. Removed the Home preview's council/photo dependency. Rewrote all four descriptions as complete, connected paragraphs and removed manual line breaks. Copy stays concise while explaining each destination more naturally.

Build/type checks passed. DOM checks verified complete paragraphs without forced breaks/clamping and a Culture SVG without photo elements. Final copy wraps naturally to six lines per card at 1440px and nine at 390px, without overflow; earlier 320px/768px checks also passed. Screenshot/security checks remain deferred.

## Supplied Lab research initiatives

Replaced the current-project placeholders with the two user-supplied research initiatives in `src/data/projects.ts`, independent of the demo flag. Cards show concise summaries, supplied domains and statuses. Expanded views preserve the fuller research descriptions as separate paragraphs and the first project's confidentiality note. “Intended Patent Filing” remains an intention, with no claim of a completed filing or granted patent. No proprietary architecture, contributor names, technologies or project links were invented. Existing archive records and alternating card motion remain.

Build/type checks passed. DOM/interaction checks at 390px and 1440px verified two current cards, five unchanged archive cards, titles/domains/statuses, both expanded descriptions, the first project's confidentiality note, absence of placeholder links in the new records, working archive expansion and no horizontal overflow/page errors. Screenshot/security checks remain deferred.

## Supplied completed-work achievements

Replaced the five completed-work placeholders with India AI Impact Summit, YUVAi, NeurIPS 2025, ICML 2026 and Hack for Delhi in `src/data/archive.ts`, independently of the demo flag. Cards display concise summaries, supplied categories and recognition; expanded views retain the full supplied descriptions and prominently show recognition. Archive category text retains the warm palette. No paper titles, authors, dates beyond supplied titles, source URLs, DOIs, images or contributor names were invented.

Build/type checks passed. DOM/interaction checks at 390px and 1440px verified all five titles/categories/recognition labels and expanded descriptions, absence of placeholder links/images, both current research records remaining present, the first current project's patent-intent/confidentiality text, and no overflow/page errors. Screenshot/security checks remain deferred.

## Lab surfaces and expanded record redesign

Replaced muddy brown/teal card surfaces with lighter warm graphite/brass for completed work and cool slate/blue for current research. Matching code-window tones preserve the selected Aura card composition. Recognition now appears once near each archive card's title rather than repeating a generic type and result.

Moved expanded records into `WorkRecord.tsx`: a wider editorial header with category/domain, white/accent title and a prominent recognition or research-status column; original SVG illustrations for achievements, publications, public systems scope and prediction uncertainty; and a separate narrative area. The first research project's confidentiality statement has its own footer section. The two research status clauses remain separate and accurate. Supplied text and support for optional images, contributors, abstracts, venues, DOI, objectives, technologies, collaboration and safe source links remain. Dialogs now use the actual record heading as their accessible name; other dialog callers retain their existing labels.

Build/type checks passed. DOM/interaction checks at 390px, 768px and 1440px verified distinct computed surface/window/accent palettes, all seven correctly labelled records, four appropriate visual variants, supplied descriptions/statuses, confidentiality, responsive column changes, full title containment, internal scrolling with a visible close control, background scroll locking and restoration, and both close-button/Escape dismissal without page errors or horizontal overflow. A normal-motion keyboard open/Escape-close check passed. Screenshot/security checks and final performance profiling remain deferred as requested.

## Home-style Lab cards with retro expanded records

Collapsed Lab cards now reuse Home's card, illustration-window, heading, paragraph and responsive split-layout styles. Both work sections use neutral gray surfaces with blue accents, retain their supplied content and alternate side motion, and open the full record from an accessible button. The prior HTML-code preview is replaced by the record's appropriate illustration within the same Home-style inset window.

Expanded records retain all details and use a retro-futuristic console treatment: blue hairline framing, sharper corners, mono status/section headings, quiet grid/scanline textures limited to artwork, white/blue titles and a separate intellectual-property section. Decorative textures are static; no extra animation loop or renderer was introduced.

Build/type checks passed. DOM comparisons at 390px, 768px and 1440px confirmed all seven Lab cards match Home's computed surface, radius, border, heading size/line height and responsive layout. All illustrations remained visible. All seven expanded records passed full-content/confidentiality checks, actual-heading accessible names, blue title emphasis, grid/mono styling, contained layouts, internal scrolling with a visible close control and Escape dismissal, without page errors or horizontal overflow. Screenshot/security checks remain deferred.

## Lab light stays visible

Removed the guardian-dependent light visibility gate, opacity transition and Lab shader introduction. The light now renders immediately during the Lab robot's walk and remains visible afterward. Boot/modal/cursor performance pausing remains; other pages retain their existing shader introduction. Removed the now-unused Lab entrance marker/state.

Build/type checks passed. A rendered-browser DOM/WebGL-uniform check confirmed full intro values while the guardian remained mounted, opacity 1 with a 0-second transition, and continued visibility after the robot was dismissed. Screenshot/security checks remain deferred.

## Supplied Arena events with placeholder images

Replaced event fixtures with six past initiatives and two upcoming programmes, independent of the demo flag. Added separate upcoming/archive collections and a responsive category selector for the eight supplied categories. Expanded records include full descriptions, reach where supplied, collaborators, competition/training/focus lists, and the supplied report/photo-folder links. Existing blurred-image/title composition and native-window scroll stack remain.

Dates retain supplied precision: 2019/2020/2026 are shown as years, Code to School says “Documented by 2020”, HPC-AMS shows 6–17 October 2025, and upcoming events have no fabricated date. Upcoming titles are visibly provisional. The annual report confirms the HPC dates and C-DAC Pune partnership; additional institutional involvement remains pending. No MIT identity, name, logo or confirmed sponsorship claim was added; a generic sponsorship-pending note remains. The terminal events command uses the same date labels and marks provisional titles.

Following the user's steering, all eight covers use original abstract SVG placeholders. Downloaded recruitment photos are outside public assets and not referenced by the page; only the supplied external album link is retained.

Build/type checks passed. DOM/interaction checks at 390px and 1440px verified 6 past/2 upcoming cards, precise date labels without invented January dates, loaded SVG covers, all eight expanded records, supplied topic lists/source links/pending notes, all eight category filters, and no overflow/page errors. Screenshots/security checks remain deferred.

## Subtle site-wide size reduction

Reduced major headings, card widths, preview heights, profile-carousel cards, section padding and expanded-record widths by approximately 4–5%. Home/Lab cards still share their layout; the computer/wordmark/introduction alignment uses the same shared dimensions. Carousels measure their smaller cards normally. The wide-screen content limit is slightly narrower. Body text retains a 16px floor where previously present; metadata, navigation and touch controls were not scaled down. No CSS page zoom, content truncation or copy changes were introduced.

Build/type checks passed. DOM/interaction checks at 390px and 1440px covered all five pages, intact supplied records, smaller card bounds, Home title/copy alignment, readable body sizing, student/faculty profile expansion, Arena and Lab expanded records, terminal opening/closing and no horizontal overflow/page errors. Faculty count was checked against the current user-edited roster. Screenshot/security checks remain deferred.

## Translucent expanded-card backgrounds

All non-terminal dialogs now share a slightly translucent dark surface and toolbar with a softly blurred, lighter page backdrop. Arena and Lab record tints use alpha colors, including Lab's artwork panel. Transparency applies to backgrounds rather than the whole dialog, keeping text and images opaque. Reduced-transparency preferences restore solid surfaces. No additional animation loop or nested backdrop blur was added.

Build/type checks passed. DOM/interaction checks covered student, faculty, Arena and Lab expanded cards: computed alpha surfaces/toolbars, full content opacity, backdrop blur, contained layouts and Escape closing. The CRT terminal retains its original black surface. Screenshot/security checks remain deferred.

## Neutral gray expanded cards

Replaced expanded-card blue surfaces, frames, highlights and notes with neutral gray/white while retaining slight background transparency. Shared profile dialogs use gray accents; Lab illustrations use gray through scoped variables, and Arena's abstract SVG covers are desaturated only in expanded views. Main page/card accents remain unchanged. Text/photos stay opaque and reduced-transparency fallback colors are neutral.

Build/type checks passed. DOM/interaction checks on student, faculty, Arena and Lab records confirmed equal RGB channels with alpha below 1 for surfaces/toolbars, gray scoped accents, gray Lab title emphasis, desaturated Arena placeholder artwork and functional dismissal. Screenshot/security checks remain deferred.

## LineSpiral background and clear navigation

Integrated the full user-supplied React Bits LineSpiral JS/CSS source as the site's background, with white/blue colors, original layered motion/bloom and a DPR-1/900,000-pixel rendering cap. Unmounted SiteLightRays and SiteGlowCursor from App while retaining their source for later use. The normal browser cursor is active. The new effect pauses for boot/dialogs/the guardian, freezes for reduced motion and excludes touch, text inputs/selection and navigation from pointer reactions.

The spiral is clipped below the visible navigation region; clipping follows scroll and header size without reallocating the canvas. Navigation stays transparent. Expanded mobile navigation uses document flow to keep its text clear of page content.

The initial integration build passed before the user's follow-up. The user then explicitly deferred further checks; final navigation changes and the complete integration remain pending verification. No further build, browser, screenshot, security or performance checks were run after that request.
