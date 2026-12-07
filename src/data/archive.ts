import type { ArchiveEntry } from "./types";
import { DEMO_CONTENT } from "./demo";
import { demoArchive } from "./demo-content";
export const archive: ArchiveEntry[] = DEMO_CONTENT ? demoArchive : []; // Verified records replace the empty branch.
