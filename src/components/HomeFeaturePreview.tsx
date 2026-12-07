import "./HomeFeaturePreview.css";

export type HomeFeatureKind = "dna" | "arena" | "lab" | "collective";
const previews = {
  dna: { title: "Our DNA", headline: "Curiosity connects us." },
  arena: { title: "The Arena", headline: "Learn. Compete. Create." },
  lab: { title: "The Lab", headline: "From research to reality." },
  collective: {
    title: "The Culture",
    headline: "Good ideas need good people.",
  },
};

// Original illustrations inside the user's Aura-inspired inset window.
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
          <svg
            className="feature-illustration"
            viewBox="0 0 360 220"
            fill="none"
          >
            {kind === "dna" && (
              <>
                <path
                  className="feature-art-wire"
                  d="M76 48Q150 34 180 110M284 48Q210 34 180 110M76 174Q150 190 180 110M284 174Q210 190 180 110"
                />
                <circle
                  cx="180"
                  cy="110"
                  r="69"
                  className="feature-art-orbit"
                />
                <circle
                  cx="180"
                  cy="110"
                  r="44"
                  className="feature-art-panel"
                />
                <path
                  d="m167 99-11 11 11 11m26-22 11 11-11 11m-10-27-7 32"
                  className="feature-art-accent-stroke"
                />
                {[
                  { x: 76, y: 48, label: "ASK", glyph: "?" },
                  { x: 284, y: 48, label: "LEARN", glyph: "+" },
                  { x: 76, y: 174, label: "SHARE", glyph: "↗" },
                  { x: 284, y: 174, label: "BUILD", glyph: "{ }" },
                ].map((node) => (
                  <g key={node.label}>
                    <rect
                      x={node.x - 34}
                      y={node.y - 25}
                      width="68"
                      height="50"
                      rx="12"
                      className="feature-art-panel"
                    />
                    <text
                      x={node.x}
                      y={node.y + 8}
                      textAnchor="middle"
                      className="feature-art-glyph"
                    >
                      {node.glyph}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 45}
                      textAnchor="middle"
                      className="feature-art-label"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </>
            )}
            {kind === "arena" && (
              <>
                <path
                  d="M43 45v130q0 16 16 16h247"
                  className="feature-art-wire"
                />
                <circle
                  cx="43"
                  cy="45"
                  r="6"
                  className="feature-art-accent-fill"
                />
                <rect
                  x="70"
                  y="22"
                  width="248"
                  height="52"
                  rx="12"
                  className="feature-art-panel"
                />
                <path
                  d="m91 39-9 9 9 9m16-18 9 9-9 9"
                  className="feature-art-accent-stroke"
                />
                <text x="136" y="55" className="feature-art-title">
                  WORKSHOPS
                </text>
                <rect
                  x="88"
                  y="89"
                  width="248"
                  height="52"
                  rx="12"
                  className="feature-art-panel"
                />
                <path
                  d="m108 107 7-5 7 5-3 8 6 7h-20l6-7z"
                  className="feature-art-accent-stroke"
                />
                <text x="150" y="122" className="feature-art-title">
                  CHALLENGES
                </text>
                <rect
                  x="106"
                  y="156"
                  width="230"
                  height="52"
                  rx="12"
                  className="feature-art-panel"
                />
                <path
                  d="m126 188 11-22 11 22m-17-7h12"
                  className="feature-art-accent-stroke"
                />
                <text x="167" y="188" className="feature-art-title">
                  HACKATHONS
                </text>
              </>
            )}
            {kind === "lab" && (
              <>
                <rect
                  x="22"
                  y="22"
                  width="116"
                  height="161"
                  rx="10"
                  className="feature-art-panel"
                />
                <path
                  d="M42 48h55m-55 16h75m-75 12h60m-60 12h42"
                  className="feature-art-paper-line"
                />
                <path
                  d="M44 155v-42m0 42h72m-64-9 16-15 14 6 22-28"
                  className="feature-art-accent-stroke"
                />
                <path
                  d="M150 106h42m-9-8 9 8-9 8"
                  className="feature-art-wire"
                />
                <path
                  d="m263 41 61 33v70l-61 34-61-34V74z"
                  className="feature-art-panel"
                />
                <path
                  d="m202 74 61 34 61-34m-61 34v70m-30-120 61 34v68m-92-51 61 34 61-34"
                  className="feature-art-accent-stroke"
                />
                <circle
                  cx="263"
                  cy="108"
                  r="6"
                  className="feature-art-accent-fill"
                />
                <text
                  x="80"
                  y="210"
                  textAnchor="middle"
                  className="feature-art-label"
                >
                  RESEARCH
                </text>
                <text
                  x="263"
                  y="210"
                  textAnchor="middle"
                  className="feature-art-label"
                >
                  PROTOTYPE
                </text>
              </>
            )}
            {kind === "collective" && (
              <>
                <rect
                  x="85"
                  y="79"
                  width="190"
                  height="103"
                  rx="10"
                  className="feature-art-panel"
                />
                <rect
                  x="95"
                  y="89"
                  width="170"
                  height="82"
                  rx="5"
                  fill="#0a1119"
                />
                <path
                  d="M85 182 62 202h236l-23-20M151 194h59"
                  className="feature-art-wire"
                />
                <path
                  d="m117 108 9 7-9 7m21 0h26m-47 16h72m-72 12h45"
                  className="feature-art-accent-stroke"
                />
                <path d="m213 117 7 25 6-10 11-3z" fill="#dbe6f2" />
                <path
                  d="m184 138 6 21 5-8 9-2z"
                  className="feature-art-accent-fill"
                />
                <path
                  d="M25 151h31v27a8 8 0 0 1-8 8H33a8 8 0 0 1-8-8zm31 5h5a9 9 0 0 1 0 18h-5M32 140v-10m13 10v-15"
                  className="feature-art-wire"
                />
                <path
                  d="m292 114 10 10-10 10m17-20 10 10-10 10"
                  className="feature-art-accent-stroke"
                />
                <path
                  d="M34 18h82a10 10 0 0 1 10 10v19a10 10 0 0 1-10 10H82L67 70V57H34a10 10 0 0 1-10-10V28a10 10 0 0 1 10-10Z"
                  className="feature-art-panel"
                />
                <text
                  x="75"
                  y="44"
                  textAnchor="middle"
                  className="feature-art-glyph"
                >
                  &lt;/&gt;
                </text>
                <path
                  d="M243 20h66a10 10 0 0 1 10 10v19a10 10 0 0 1-10 10h-20v13l-15-13h-31a10 10 0 0 1-10-10V30a10 10 0 0 1 10-10Z"
                  className="feature-art-panel"
                />
                <path
                  d="m258 40 9 8 18-19"
                  className="feature-art-accent-stroke"
                />
              </>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
