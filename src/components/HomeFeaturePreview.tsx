import { council } from "../data/council";
import { events } from "../data/events";
import { projects } from "../data/projects";
import "./HomeFeaturePreview.css";

export type HomeFeatureKind = "dna" | "arena" | "lab" | "collective";
const previews = {
  dna: { title: "The collective", headline: "Built on curiosity." },
  arena: { title: "Event board", headline: "Ideas meet a deadline." },
  lab: { title: "Project workspace", headline: "From question to prototype." },
  collective: { title: "Shared workspace", headline: "Build together." },
};

// Inset interface composition adapted from the user-supplied Aura 22241D markup.
export function HomeFeaturePreview({ kind }: { kind: HomeFeatureKind }) {
  const preview = previews[kind];
  return (
    <div
      className={`home-feature-preview home-feature-preview--${kind}`}
      aria-hidden="true"
    >
      <div className="feature-preview-window">
        <div className="feature-window-header">
          <span className="feature-window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mono">{preview.title}</span>
        </div>
        <div className="feature-window-body">
          <span className="feature-window-rule" />
          <p className="feature-window-heading">{preview.headline}</p>
          {kind === "dna" && (
            <div className="feature-board-tiles feature-board-people">
              {council.slice(0, 3).map((member) => (
                <div key={member.id}>
                  <img
                    src={member.photo}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: member.photoPosition }}
                  />
                  <span>{member.name}</span>
                </div>
              ))}
            </div>
          )}
          {kind === "arena" && (
            <div className="feature-board-events">
              {events.slice(0, 2).map((event) => (
                <div key={event.id}>
                  <span className="feature-event-mark" />
                  <span>{event.name}</span>
                  <span className="mono">{event.category}</span>
                </div>
              ))}
            </div>
          )}
          {kind === "lab" && (
            <div className="feature-board-tiles feature-board-projects">
              {projects.slice(0, 3).map((project, i) => (
                <div key={project.id}>
                  <span className="mono">{["Plan", "Build", "Review"][i]}</span>
                  <span>{project.title}</span>
                  <i />
                  <i />
                </div>
              ))}
            </div>
          )}
          {kind === "collective" && (
            <div className="feature-board-tiles feature-board-community">
              {[
                { glyph: "?", text: "Ask" },
                { glyph: "+", text: "Share" },
                { glyph: "</>", text: "Build" },
              ].map((item) => (
                <div key={item.text}>
                  <span>{item.glyph}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
