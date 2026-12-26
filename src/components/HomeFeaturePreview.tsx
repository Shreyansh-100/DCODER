import "./HomeFeaturePreview.css";

export type HomeFeatureKind = "dna" | "arena" | "lab" | "collective";

const previews = {
  dna: "Our DNA",
  arena: "The Arena",
  lab: "The Lab",
  collective: "The Culture",
};

export function HomeFeaturePreview({ kind }: { kind: HomeFeatureKind }) {
  return (
    <div
      className="home-feature-preview"
      aria-hidden="true"
    >
      <div className="feature-preview-window">
        <div className="feature-window-header">
          <span className="feature-window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mono">{previews[kind]}</span>
        </div>
        <img
          className="home-feature-art"
          src={`/assets/home/${kind}.webp`}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
