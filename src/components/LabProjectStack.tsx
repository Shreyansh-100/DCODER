import type { ActiveProject, ArchiveEntry } from "../data/types";
import { SideEntrance } from "./SideEntrance";
import { LabWorkVisual } from "./LabWorkVisual";
import "./HomeFeaturePreview.css";
import "./LabProjectStack.css";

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
      <div className="lab-project-flow home-feature-flow">
        {entries.map((entry, index) => {
          const archived = "type" in entry;
          const domain = archived ? entry.category : entry.domain;
          const status = archived
            ? (entry.outcome ?? entry.type)
            : entry.status;
          return (
            <SideEntrance
              key={entry.id}
              from={index % 2 === 0 ? "right" : "left"}
              className="lab-project-entry"
            >
              <button
                className="home-feature-card lab-work-card"
                aria-haspopup="dialog"
                onClick={() => onSelect(entry)}
              >
                <div className="home-feature-content">
                  <div
                    className="home-feature-preview lab-work-preview"
                    aria-hidden="true"
                  >
                    <div className="feature-preview-window">
                      <div className="feature-window-header">
                        <span className="feature-window-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="mono">
                          {archived ? "Completed work" : "Research in progress"}
                        </span>
                      </div>
                      <div className="feature-window-body">
                        <span className="feature-window-rule" />
                        <p className="feature-window-heading">
                          {archived ? status : domain?.split(",")[0]}
                        </p>
                        <LabWorkVisual work={entry} />
                      </div>
                    </div>
                  </div>
                  <div className="home-feature-details">
                    <div className="home-feature-label mono">{status}</div>
                    <h3>{entry.title}</h3>
                    {domain && <p className="lab-work-domain mono">{domain}</p>}
                    <p className="lab-work-summary">{entry.summary}</p>
                    {archived && entry.date && (
                      <p className="lab-work-date mono">{entry.date}</p>
                    )}
                    <span className="text-link lab-work-open">
                      View details <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>
              </button>
            </SideEntrance>
          );
        })}
      </div>
    </div>
  );
}
