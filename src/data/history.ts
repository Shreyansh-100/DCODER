import type { Milestone } from "./types";
import { DEMO_CONTENT } from "./demo";
import { demoHistory } from "./demo-content";
export const history: Milestone[] = DEMO_CONTENT ? demoHistory : []; // Verified records replace the empty branch.
