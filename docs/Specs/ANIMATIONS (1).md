# Task 01 — boot and animation system
## Boot sequence
On first entry per browser session (proposed default), display a full-viewport black overlay, with no navbar, spinner or extra copy. Canvas 2D binary rain: only 0 and 1, white streams with sparse neon-blue accents, randomized speed/length/opacity. 0–0.5s streams start; 0.5–2s vertical falling streams; 2–4s density grows; 4–4.5s viewport becomes densely filled; 4.5–5s dissolve overlay and digits to reveal mounted homepage/current route. Exactly ~5 seconds total in normal conditions. No green Matrix styling. Render underlying page independently; never wait for LLM or assets to finish. Skip on Escape and reduced-motion; mark session played, restore focus and scroll, remove overlay and cancel RAF/listeners on completion/unmount. Handle resize and cap DPR; use elapsed time, not frame counts; no white flash. If storage unavailable, gracefully fall back to in-memory flag.

## Motion rules
Natural scrolling, no hijacking. Use reveals, modest parallax and shared-layout expansion; prioritize legibility and stable inputs. Use IntersectionObserver or appropriate Motion hooks; keep content available if JS animation fails. Stop offscreen/hidden effects and dispose GPU resources. Respect prefers-reduced-motion, mobile/touch and keyboard. Avoid simultaneous heavy 3D/inference workloads. Each page has one signature motion: Home computer, DNA guardian and carousel, Arena masonry, Lab archive/blueprint.

## References to inspect before coding
- https://reactbits.dev/ and https://github.com/DavidHDev/react-bits — inspect current component catalog, source and licence; adapt Decrypted Text, Scroll Reveal, Scroll Float, Animated Content, Fade Content, Magnet, Pixel Transition, Letter Glitch, Circular Gallery, Masonry, Scroll Stack, Chroma Grid only where suitable. Do not blindly import all effects.
- https://github.com/search?q=matrix+rain+canvas+javascript&type=repositories — inspect suitable binary rain implementations and licences; custom Canvas preferable. Letter Glitch is inspiration, not falling rain.
- https://r3f.docs.pmnd.rs/ and https://drei.docs.pmnd.rs/ — 3D rendering and animation docs.
- https://www.mixamo.com/ — optional rig/walk animation source; verify asset terms.
References are discovery starting points, not verified asset selections. Document exact references and licences actually used.
