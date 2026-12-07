import type { ActiveProject } from "./types";
import { DEMO_CONTENT } from "./demo";
import { demoProjects } from "./demo-content";
export const projects: ActiveProject[] = DEMO_CONTENT ? demoProjects : []; // Verified records replace the empty branch.
