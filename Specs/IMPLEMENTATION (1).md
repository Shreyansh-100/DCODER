# Implementation sequence
1. Inspect repository, existing skills and assets. Read all specs. Set up or adapt React/TS/Vite and static routes; define shared tokens/navbar/footer, content contracts and placeholders. Do not overwrite existing skills.
2. Implement binary rain boot sequence, route transitions and accessible global layout. Verify five-second timing and cancellation.
3. Build Home content and real cursor-responsive CRT scene with fallback. Build terminal dialog and engine abstraction; integrate actual WebLLM worker, model download states and scripted fallback.
4. Build Our DNA history, guardian walk with scroll cancellation, circular council gallery and personnel modal.
5. Build Arena animated event archive and details.
6. Build Lab archive, ongoing work blueprint/modules and collaboration CTA.
7. Integrate real supplied assets, verify all data and licences. Apply design skill during each stage. Render and inspect every route and critical interaction; fix problems and run checks.

Suggested source layout: src/pages/{Home,OurDNA,Arena,Lab}.tsx; src/components/{common,intro,home,terminal,dna,arena,lab,animations}/; src/data/; src/workers/llm.worker.ts; src/styles/; assets. Names are flexible, keep responsibilities isolated. Prefer shared accessible dialog primitive and centralized animation tokens rather than duplicating logic. Lazy-load route-specific heavy code and dispose resources. Add README with install/dev/build/preview instructions, static hosting rewrite guidance, content editing, model size/requirements, fallback and credits. Use npm scripts appropriate to existing project. Run build and typecheck, lint/test if configured; add meaningful interaction tests where feasible. Test actual rendered interface, not just code. Report unresolved content, asset, hardware or verification gaps and any changes from spec.
