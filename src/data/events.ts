import type { SocietyEvent } from "./types";
import { DEMO_CONTENT } from "./demo";
import { demoEvents } from "./demo-content";
export const events: SocietyEvent[] = DEMO_CONTENT ? demoEvents : []; // Verified records replace the empty branch.
