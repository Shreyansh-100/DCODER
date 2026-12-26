# Third-party notices

The current implementation adapts React Bits ScrollStack from its original source. It retains the native sticky-slot/depth calculation, with glide, wheel interception, snapping, contained scrolling and blur removed; tall content, reduced motion, keyboard access and visibility cleanup are handled explicitly. Source: https://github.com/DavidHDev/react-bits/blob/main/src/content/Components/ScrollStack/ScrollStack.jsx . The same full licence below applies.

The earlier Magnet adaptation has been removed. `ArcCursor.tsx`, `HorizonBloom.tsx` and `CouncilCarousel.tsx` originally contained project-authored code inspired by public effect concepts, implemented following the user's explicit choice. They contain no React Bits Pro source or preview assets and are not represented as licensed Pro components.

The focused sequential text-scramble adaptation in `src/components/DecryptedText.tsx` is informed by the original React Bits Decrypted Text implementation. Source inspected on 6 December 2026: https://github.com/DavidHDev/react-bits/blob/main/src/content/TextAnimations/DecryptedText/DecryptedText.jsx . Local changes simplify to one brief, once-only sequential effect, avoid per-frame React state and width measurement, reserve the text footprint, and preserve an accessible name and reduced-motion text.

MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

## Commons Clause Restriction

You may use this Software, including for any commercial purpose, **so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.**

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. **You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.**

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. **You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.**

## No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Latest public React Bits adaptations

`src/components/reactbits/GlowCursor.jsx` and `.css` adapt the public source at https://reactbits.dev/r/GlowCursor-JS-CSS.json under the full MIT + Commons Clause licence above. The original fluid simulation, bloom and click bursts are retained. Local adaptations cap rendering resolution, use the low-quality simulation preset, stop on idle/hidden states, preserve text inputs and selection, and clean up context loss. `SiteGlowCursor.tsx` disables it for touch/reduced motion/forced colors and moves the overlay into open dialogs. No React Bits Pro source is used.

`src/components/reactbits/LightRays.jsx` and `.css` originate from https://reactbits.dev/r/LightRays-JS-CSS.json . Local changes add overlay pausing and a smaller pixel budget. `ScrollStack.jsx` and `.css` originate from https://reactbits.dev/r/ScrollStack-JS-CSS.json ; class names are prefixed to coexist with the native-window stack. Both are used as website components under the full MIT + Commons Clause licence above.

`CouncilCarousel.tsx` now adapts the cylindrical positioning, critical spring (118), sampled release velocity and snapping from the inspected https://reactbits.dev/r/CircularCarousel-TS-CSS.json source. It retains the existing semantic member-card faces and dossier callback, bounded momentum, flat cards and no wheel interception or autoplay. The full licence above applies to this adaptation as well. No React Bits Pro source is used.

## Faculty Card Swap

`src/components/reactbits/CardSwap.jsx` and `.css` adapt the inspected public React Bits source at https://reactbits.dev/r/CardSwap-JS-CSS.json (component: https://reactbits.dev/components/card-swap), by David Haz. The React Bits licence above applies. The original spring integration, stack bounds, fitted 3D transforms, drag/fling handling and timed swapping are retained. Local adaptations remove unused stock-image/icon defaults, add labelled keyboard profile activation, pause while focused, hide back cards from assistive technology, stop offscreen animation frames and make reduced-motion navigation immediate. Faculty portraits and custom card content are local. No icon dependencies or new animation package were installed.

The active Faculty presentation now uses `CouncilCarousel.tsx` with an original three-card horizontal positioning option, retaining the previously attributed CircularCarousel-derived spring and drag behavior. CardSwap source remains available in the repository but is no longer mounted on Faculty.


## Lenis site scrolling

Lenis 1.3.30 (https://github.com/darkroomengineering/lenis) is the sole site scroll smoother. It runs on fine-pointer devices and is disabled for reduced motion and coarse/touch pointers. Its built-in animation loop sleeps when no scrolling animation is active. Native scroll remains in dialogs and text inputs; the Lab stacks now follow the main window instead of owning nested scrollports.

The MIT License

Copyright (c) 2024 darkroom.engineering

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Uiverse timeline card — ilkhoeri

Source: https://uiverse.io/ilkhoeri/smooth-quail-87 . HTML/CSS supplied by the user; adapted in `src/components/TimelineCard.tsx` and `TimelineCard.css`.

MIT License

Copyright (c) ilkhoeri (ilkhoeri)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## LineSpiral background

`src/components/reactbits/LineSpiral.jsx` and `.css` use the complete React Bits LineSpiral JS/CSS source supplied in the user's attachment, under the full React Bits MIT + Commons Clause licence above. The original shader, layered strands, bloom, damping, click pulses and resource cleanup remain. Local adaptations limit the framebuffer to 900,000 pixels, use low-power rendering, handle runtime reduced motion, and exclude navigation, touch and text controls from pointer effects. `SiteLineSpiral.tsx` mounts it once across routes with the site's white/blue palette and pauses for boot, dialogs and the guardian. The light and custom cursor implementations remain in source but are unmounted.
