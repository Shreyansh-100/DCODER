import type { ActiveProject, ArchiveEntry } from "../data/types";
import { ScrollStack, ScrollStackItem } from "./ScrollStack";
import { ProjectCodePreview } from "./ProjectCodePreview";

type Work = ActiveProject | ArchiveEntry;
export function LabProjectStack({
  entries,
  variant = "current",
  onSelect,
}: {
  entries: Work[];
  variant?: "current" | "archive";
  onSelect: (entry: Work) => void;
}) {
  return (
    <div
      className={`lab-project-scroll lab-project-scroll--${variant}`}
      role="region"
      aria-label={variant === "archive" ? "Past projects" : "Current projects"}
    >
      <ScrollStack
        className="project-stack"
        variant="layered"
        itemDistance={170}
        itemStackDistance={28}
      >
        {entries.map((entry) => (
          <ScrollStackItem key={entry.id}>
            <button
              className="project-module project-code-card"
              onClick={() => onSelect(entry)}
            >
              <ProjectCodePreview title={entry.title} />
              <div className="project-card-copy">
                <span className="mono project-card-accent">
                  {"type" in entry ? entry.type : entry.status}
                </span>
                <h3>{entry.title}</h3>
                <p>{entry.summary}</p>
                {"type" in entry && (entry.date || entry.outcome) && (
                  <p className="project-card-meta mono">
                    {[entry.date, entry.outcome].filter(Boolean).join(" · ")}
                  </p>
                )}
                <span className="project-card-accent">
                  {"type" in entry ? "Inspect work" : "Inspect project"} ↗
                </span>
              </div>
            </button>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </div>
  );
}
