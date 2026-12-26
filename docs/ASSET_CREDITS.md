# Asset credits and reference research

## Production assets

| Asset                                                 | Author and source                                                                                                                                                                                                              | Licence                                          | Modifications                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CRT computer / keyboard GLB                           | Innerscene Corp, [original model and download](https://www.innerscene.com/tools/library/3d-parts/retro-desktop-computer-with-13-in-crt-monitor-and-keyboard-0c2be430)                                                          | CC0 1.0, also embedded in GLB copyright metadata | Removed seven redundant flat-colour image textures; graphite PBR palette; replaced spherical glass insert with fitted curved rectangular glass and original terminal texture. 1,056,244 → 797,244 bytes; seven material batches. Source retained in `scripts/assets/crt-original.glb`; reproducible repacker: `scripts/prepare-model.py`. |
| Animated guardian                                     | Tomás Laulhé / Quaternius; [Three.js RobotExpressive](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive), [model](https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb) | CC0 1.0, per source README                       | Conversion/morph targets by Don McCurdy. Graphite material overrides, retained skeletal Walking clip, traversal-linked gait playback. Original sword geometry attached to the `Palm1R` hand bone. 463,988-byte local GLB.                                                                                                                 |
| Space Grotesk variable WOFF2                          | Florian Karsten; `@fontsource-variable/space-grotesk` 5.3.0                                                                                                                                                                    | SIL Open Font License 1.1; package LICENSE       | Self-hosted through Vite. Heading/navigation weights 500–700.                                                                                                                                                                                                                                                                             |
| Inter variable WOFF2                                  | Rasmus Andersson; `@fontsource-variable/inter` 5.3.0                                                                                                                                                                           | SIL Open Font License 1.1; package LICENSE       | Self-hosted through Vite. Body weights 400–500.                                                                                                                                                                                                                                                                                           |
| IBM Plex Mono WOFF2                                   | IBM; `@fontsource/ibm-plex-mono` 5.3.0                                                                                                                                                                                         | SIL Open Font License 1.1; package LICENSE       | Self-hosted 400/500 for terminal and metadata.                                                                                                                                                                                                                                                                                            |
| Binary boot, screen graphics and provisional wordmark | Original project implementation                                                                                                                                                                                                | Project source                                   | Canvas digit sprites and text, no copied illustrations or brand asset. Official society logo still pending.                                                                                                                                                                                                                               |
| Photography                                           | No official photography supplied                                                                                                                                                                                               | —                                                | No reference images, stock people or fake event photos shipped.                                                                                                                                                                                                                                                                           |

## Runtime / inference

The current architecture uses Groq through a minimal Cloudflare Worker. Model: `openai/gpt-oss-20b`, selected from [Groq's production model catalog](https://console.groq.com/docs/models). No model weights or API credentials are included in the website. Server deployment and account-level spending-limit setup require the owner's account; see `DEPLOYMENT.md`.

WebLLM and the Qwen browser-weight integration were removed by the latest user revision. Earlier local-inference artifacts in the retained baseline folders are historical evidence, not current runtime behavior.

React, Three.js, R3F, Drei, Motion, Wrangler and tsx retain their package notices. Motion drives route/dialog transitions. No smooth-scroll engine is installed. The native-window ScrollStack adaptation is credited under React Bits' full MIT + Commons Clause notice in `THIRD_PARTY_NOTICES.md`.

## Reference inspection and originality

`DCODER_CODEX_VISUAL_REFERENCE.html` is definitive. Its five embedded diagrams and all five external illustration slots were inspected. The linked graphite-knight image was unavailable; the armour illustration, CRT lighting reference, Oryn composition and Lurk editorial reference were visible. The diagrams guide hierarchy and behavior; none is used as production imagery.

Lusion, Active Theory, Bruno Simon, Obys and Unseen were opened through browser and web tools before implementation. Browser captures are in `artifacts/references/`. Software-rendered browser limits prevented complete interactive inspection of some sites: Active Theory reported unsupported; Bruno's canvas capture timed out; Lusion/Obys capture initially exposed loader states. Available content, original document illustrations, Oryn and Lurk were inspected. Do not treat those captures as full fidelity reproductions of the live sites.

Principles extracted: Lusion/Active Theory spatial material and deliberate interaction; Bruno object-led discovery and adaptive quality; Obys editorial scale and negative space; Unseen pacing and restraint. Their brands, copy, distinctive layout, shaders and media were not reused.

React Bits current source was downloaded and inspected before implementation: Decrypted Text, Scroll Reveal, Scroll Float, Animated Content, Circular Gallery, Masonry, Letter Glitch, Scroll Stack, Magnet, Target Cursor and Crosshair, plus LICENSE.md. Source: https://github.com/DavidHDev/react-bits . Decrypted Text's sequential effect was selectively adapted; full notice retained in `THIRD_PARTY_NOTICES.md`. Other implementations informed once-only animation, capped work, suspension and natural-scroll composition. Heavy WebGL gallery and generic all-effects imports were deliberately avoided. Existing council/gallery functionality remains semantic HTML with perspective and controlled animation.

Matrix reference repositories were inspected as research; no rain source copied: https://github.com/ianalloway/matrix-rain and https://github.com/muhammad-wei/matrix . The exact Sketchfab CRT candidate in the brief was inaccessible, so the documented CC0 Innerscene asset was selected instead. No gated assets or unverified redistribution rights were bypassed.

## Subsequent original effects

The user explicitly chose original versions inspired by the public [Arc Cursor](https://pro.reactbits.dev/docs/components/arc-cursor), [Horizon Bloom](https://pro.reactbits.dev/docs/components/horizon-bloom) and [Concave Carousel](https://pro.reactbits.dev/docs/components/concave-carousel) previews after their Code tabs showed source-access gates. Their public appearance, documented behavior and props informed the general concepts only. No Pro source, image, shader, asset or package was extracted or incorporated.

`src/components/ArcCursor.tsx` is an original bounded 2D cyan trail; `HorizonBloom.tsx` is an original CSS atmosphere with demand-driven parallax; `CouncilCarousel.tsx` is an original semantic DOM/CSS curved wall. The previous Magnet implementation was removed. Council imagery remains official-data driven. Clearly labelled abstract fixture images are created only inside browser tests to verify layout and image loading; no test people or images are published as society members. Reference/access research captures are retained separately under `artifacts/reference-arc`, `artifacts/reference-horizon` and `artifacts/reference-council`.

## Populated preview and latest component changes

The user requested visible dummy content: 23 original SVG preview assets under `public/assets/demo`, generated by `scripts/prepare-demo-assets.py`, with fictional records in `src/data/demo-content.ts`. Visible preview annotations were removed at the user’s request. These remain development illustrations and use no stock or real-person photographs. The official public React Bits LightRays, ScrollStack and CircularCarousel sources were inspected for the latest pass; source URLs and adaptations are recorded in `THIRD_PARTY_NOTICES.md`. The existing CC0 guardian asset now appears on The Lab rather than Our DNA.


## User-supplied logo and people images

All nine files in `ref/` were supplied by the user for this website. `Logo.png` is copied unchanged to `public/assets/brand/logo.png`. Student photos map by their role filenames to `public/assets/council/president.jpg`, `vice-president.png` and `secretary.jpg`. The five faculty files map in the explicitly documented order in `src/data/faculty.ts` to `public/assets/faculty/faculty-01.jpg` through `faculty-04.jpg` and `faculty-05.png`. Copies preserve the original bytes. Profile layout uses CSS positioning/containment; no face identification or image generation was used. Names and positions are editable in the two data files and were not inferred from faces. Supplied profile photos replace the development portrait illustrations in active council/faculty views.

The updated local `ref/student-council` also supplies `Treasurer.jpg` and `Joint Treasurer.jpg`, copied unchanged to `public/assets/council/treasurer.jpg` and `joint-treasurer.jpg`. The active student roster now has five supplied portraits.

## Home preview-window cards

The four Home feature cards adapt the user's supplied HTML reference from https://www.aura.build/component/22241D . The inset interface window, header dots, preview panel and content hierarchy are rebuilt in project-native CSS with the existing D_CODER fonts, gray surfaces and cyan accents. Destination-specific preview compositions use existing council images and event/project records. No new external images, icon packages or animation libraries were added.

The updated local faculty folder also supplies `11.jpg` and `22.jpg`, copied unchanged to `public/assets/faculty/faculty-06.jpg` and `faculty-07.jpg`. Both are mapped explicitly in `src/data/faculty.ts`; no identities were inferred from the photographs.

## Uiverse timeline card

Timeline cards adapt the HTML/CSS supplied by the user from https://uiverse.io/ilkhoeri/smooth-quail-87 by ilkhoeri (MIT). Author/license comments are retained at the top of `src/components/TimelineCard.tsx` and `TimelineCard.css`. The frosted frame, terminal header, clipboard morph, pink command accent and eight-second stepped typing effect are preserved. Local changes scope class names, populate the seven supplied milestones, wrap readable long-form content, implement clipboard copying and disable/pause decorative motion for reduced motion, hidden tabs and off-screen cards.

## Home feature illustrations

The four WebP assets in `public/assets/home` were made for this project with the built-in image generation tool. The shared prompt called for charcoal backgrounds, electric blue geometry, restrained glow, and compositions readable in a wide crop, with no text, people or hardware.

| Card | Prompt subject |
| --- | --- |
| Our DNA | A braided graph of software commits splitting and rejoining |
| The Arena | Three lanes of test cases converging on a verification mark |
| The Lab | An experimental data plot with sample points and an uncertainty band |
| The Culture | Three contributors’ cursors and change blocks merging into one branch |

## Lab record illustrations

`LabWorkVisual.tsx` contains original inline SVG artwork for recognition, publications, public AI collaboration scope and uncertainty-aware prediction. The research illustrations express only the supplied public topics; they contain no measured results, proprietary architecture or reconstructed methodologies. No external artwork or additional rendering library is used.

## Arena events and temporary covers

The eight SVG covers in `public/assets/events/` are original abstract placeholders authored for the supplied events. They are not photographs or depictions of actual event attendance. Per the user's follow-up, recruitment photographs are not used as covers or gallery images; the supplied photo-folder link remains in the event record. Previously fetched reference JPEGs were moved outside public assets to `ref/events/council-recruitment-2026/` for potential later use.

HPC-AMS dates (6–17 October 2025) and the C-DAC Pune partnership were checked against the user-linked [Annual Report 2025–26](https://drive.google.com/file/d/1Ax3dE6-JO_z17GbS3WeymflDJR9IpYsR/view), read through the Google Drive plugin. The report does not name South Asian University, so that additional institutional involvement is not asserted publicly. The supplied [recruitment photo folder](https://drive.google.com/drive/folders/1cuLTK7T8-Sv4etqoYgpvKVdQNLgKZUh1) contains seven photographs; no individual identities or exact event date were inferred from them.
