# D_CODER — project specification
A static, frontend-only website for D_CODER, a student technical society at Delhi Technological University (DTU). The site should be memorable, technically expressive and specific to the society, not a generic SaaS template. Use D_CODER as provisional wordmark spelling (user also wrote DCODER); official logo is pending.

## Navigation
| Label | Route | Purpose |
|---|---|---|
| Home | / | Identity, interactive computer, society overview |
| Our DNA | /about | History and core council |
| The Arena | /events | Event archive |
| The Lab | /projects | Achievements, research, ongoing work, collaboration |

## Stack
React, TypeScript, Vite, React Router, CSS design tokens; Three.js with React Three Fiber and Drei for actual 3D; Motion for shared-layout transitions if useful; selectively adapt React Bits; Canvas 2D for boot; WebLLM (@mlc-ai/web-llm) with WebGPU in a worker. Pin mutually compatible versions after checking official docs. Avoid redundant animation libraries unless a chosen React Bits component genuinely requires one. Static hosting only; document SPA rewrite to index.html for direct routes (or use a compatible static routing solution if host cannot rewrite). No backend. Build output must be deployable as static files. Remote model-weight downloads are permitted; inference stays local.

## Scope
Five tasks: global boot and visual identity, Home and local terminal, Our DNA, The Arena, The Lab. Shared responsive navbar and footer, keyboard accessibility, graceful fallback, content-driven components. Exact copy, official images, contact details, model and licences remain pending. All proposed compositions are implementation defaults, not new society facts.
