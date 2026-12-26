import type { ActiveProject, ArchiveEntry } from "../data/types";
export type LabWork = ActiveProject | ArchiveEntry;

export function LabWorkVisual({ work }: { work: LabWork }) {
  if ("type" in work && work.photo) {
    return (
      <img
        className="lab-work-photo"
        src={work.photo.src}
        alt=""
        loading="lazy"
        decoding="async"
      />
    );
  }
  const kind =
    "type" in work
      ? work.type === "research"
        ? "publication"
        : "achievement"
      : work.domain?.includes("Predictive")
        ? "forecast"
        : "systems";
  return (
    <svg
      className="lab-work-visual"
      viewBox="0 0 400 260"
      fill="none"
      aria-hidden="true"
      data-visual={kind}
    >
      {kind === "achievement" && (
        <>
          <circle cx="200" cy="123" r="92" className="lab-art-orbit" />
          <path
            d="M139 63v59c0 39 27 62 61 62s61-23 61-62V63z"
            className="lab-art-panel"
          />
          <path
            d="M139 81h-28v26c0 26 16 40 38 40m112-66h28v26c0 26-16 40-38 40M200 184v27m-34 0h68"
            className="lab-art-line"
          />
          <path
            d="m200 91 10 21 23 3-17 17 4 23-20-11-20 11 4-23-17-17 23-3z"
            className="lab-art-fill"
          />
          <path
            d="m93 169-12-10m18 27-17-4m225-13 12-10m-18 27 17-4M99 48l7-13m188 13-7-13"
            className="lab-art-line"
          />
          <path
            d="M110 205q-35-39-28-80m208 80q35-39 28-80"
            className="lab-art-muted"
          />
        </>
      )}
      {kind === "publication" && (
        <>
          <rect
            x="78"
            y="29"
            width="190"
            height="202"
            rx="5"
            className="lab-art-paper-back"
            transform="rotate(-8 78 29)"
          />
          <rect
            x="110"
            y="25"
            width="190"
            height="207"
            rx="5"
            className="lab-art-panel"
          />
          <path
            d="M133 53h62m-62 18h142m-142 12h142m-142 12h93m-93 27h61m-61 11h61m-61 11h53m24-22h65m-65 11h65m-65 11h53m-118 45h142m-142 11h117"
            className="lab-art-muted"
          />
          <circle cx="219" cy="166" r="6" className="lab-art-fill" />
          <path
            d="m219 166-43-22m43 22 39-22m-39 22-43 22m43-22 39 22"
            className="lab-art-line"
          />
          <circle cx="176" cy="144" r="4" className="lab-art-fill" />
          <circle cx="258" cy="144" r="4" className="lab-art-fill" />
          <circle cx="176" cy="188" r="4" className="lab-art-fill" />
          <circle cx="258" cy="188" r="4" className="lab-art-fill" />
        </>
      )}
      {kind === "systems" && (
        <>
          <path
            d="M112 63 200 130l88-67M112 197l88-67 88 67"
            className="lab-art-muted"
          />
          <circle cx="200" cy="130" r="52" className="lab-art-orbit" />
          <rect
            x="166"
            y="99"
            width="68"
            height="62"
            rx="16"
            className="lab-art-panel"
          />
          <text x="200" y="140" textAnchor="middle" className="lab-art-symbol">
            AI
          </text>
          {[
            { x: 26, y: 39, w: 122, text: "COLLABORATE" },
            { x: 252, y: 39, w: 122, text: "OPERATE" },
            { x: 26, y: 174, w: 122, text: "FINANCE" },
            { x: 252, y: 174, w: 122, text: "DECIDE" },
          ].map((node) => (
            <g key={node.text}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height="46"
                rx="8"
                className="lab-art-panel"
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + 28}
                textAnchor="middle"
                className="lab-art-label"
              >
                {node.text}
              </text>
            </g>
          ))}
        </>
      )}
      {kind === "forecast" && (
        <>
          <path d="M45 206V42m0 164h310" className="lab-art-muted" />
          <path
            d="M52 178c34-12 55-70 91-49s42 25 76-18 78-48 127-72v104c-49-7-75 38-127 24s-48 20-76 9-57 20-91 22z"
            className="lab-art-band"
          />
          <path
            d="M52 188c34-12 55-60 91-37s42 0 76-11 78-56 127-49"
            className="lab-art-line"
          />
          <path
            d="M219 140v-29m0 29v27m-6-56h12m-12 56h12M300 103V61m0 42v43m-6-85h12m-12 85h12"
            className="lab-art-muted"
          />
          <circle cx="143" cy="151" r="4" className="lab-art-fill" />
          <circle cx="219" cy="140" r="4" className="lab-art-fill" />
          <circle cx="300" cy="103" r="4" className="lab-art-fill" />
          <text x="52" y="233" className="lab-art-label">
            PREDICTION + UNCERTAINTY
          </text>
        </>
      )}
    </svg>
  );
}
