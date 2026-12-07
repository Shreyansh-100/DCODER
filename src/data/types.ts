export interface Society {
  name: string;
  affiliation: string;
  summary?: string;
  tagline?: string;
  location?: string;
  email?: string;
  socials?: { label: string; url: string }[];
  activities: { title: string; description: string; route: string }[];
}
export interface Milestone {
  id: string;
  dateLabel: string;
  title: string;
  titleEmphasis?: string;
  description: string;
  image?: string;
}
export interface Member {
  id: string;
  name: string;
  position: string;
  branch: string;
  bio: string;
  photo?: string;
  photoPosition?: string;
  photoFit?: "cover" | "contain";
}
export interface SocietyEvent {
  id: string;
  name: string;
  shortName?: string;
  date?: string;
  endDate?: string;
  dateLabel?: string;
  status?: "past" | "upcoming";
  provisionalTitle?: boolean;
  collaborators?: string[];
  reach?: string;
  notes?: string[];
  highlightsTitle?: string;
  resourceLinks?: { label: string; url: string }[];
  category?: string;
  shortDescription: string;
  fullDescription: string;
  coverImage?: string;
  gallery?: string[];
  websiteUrl?: string;
  highlights?: string[];
}
export interface ArchiveEntry {
  id: string;
  type: "competition" | "research" | "project" | "initiative";
  title: string;
  category?: string;
  summary: string;
  details?: string;
  date?: string;
  image?: string;
  contributors?: string[];
  outcome?: string;
  venue?: string;
  abstract?: string;
  doi?: string;
  url?: string;
}
export interface ActiveProject {
  id: string;
  title: string;
  domain?: string;
  confidentialityNote?: string;
  summary: string;
  details?: string;
  objectives?: string[];
  technologies?: string[];
  status: string;
  contributors?: string[];
  collaboration?: string;
  url?: string;
}
export const safeLink = (url?: string) =>
  url && /^(https:\/\/|mailto:)/.test(url) ? url : undefined;
export function validateRecords(records: { id: string }[]) {
  const ids = new Set<string>();
  for (const record of records) {
    if (ids.has(record.id))
      throw new Error(`Duplicate content ID: ${record.id}`);
    ids.add(record.id);
  }
}
