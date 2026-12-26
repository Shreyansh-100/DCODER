# Static content contracts
Use typed records in src/data (or equivalent). Example TypeScript contracts; extend only as required. Empty arrays/explicit placeholders are preferable to fabricated records. All links optional until verified. Use ISO dates where known; don't invent exact dates from partial information.

```ts
export interface Society { name: string; affiliation: string; summary?: string; tagline?: string; logo?: string; location?: string; email?: string; socials?: {label:string; url:string}[]; activities?: {title:string; description:string}[] }
export interface Milestone { id:string; dateLabel:string; title:string; description:string; image?:string }
export interface Member { id:string; name:string; position:string; branch:string; bio:string; photo?:string }
export interface Event { id:string; name:string; date:string; category?:string; shortDescription:string; fullDescription:string; coverImage?:string; gallery?:string[]; websiteUrl?:string; highlights?:string[] }
export interface ArchiveEntry { id:string; type:'competition'|'research'|'project'|'initiative'; title:string; summary:string; details?:string; date?:string; image?:string; contributors?:string[]; outcome?:string; venue?:string; abstract?:string; doi?:string; url?:string }
export interface ActiveProject { id:string; title:string; summary:string; details?:string; objectives?:string[]; technologies?:string[]; status:string; contributors?:string[]; collaboration?:string; url?:string }
```
Use society.ts, history.ts, council.ts, events.ts, archive.ts, projects.ts; keep content separate from UI. Provide a clearly marked development demo fixture only if needed to test layout; do not publish as factual content. Society name and DTU affiliation are supplied; other official details pending. Include accessible alt text for meaningful images and validate unique IDs and link schemes.
