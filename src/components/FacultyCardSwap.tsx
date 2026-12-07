import { useEffect, useRef, useState } from "react";
import type { Member } from "../data/types";
import { useReducedMotion } from "./hooks";
import CardSwap, { Card, type CardSwapHandle } from "./reactbits/CardSwap";

export function FacultyCardSwap({
  members,
  onSelect,
  paused,
}: {
  members: Member[];
  onSelect: (member: Member) => void;
  paused: boolean;
}) {
  const deck = useRef<CardSwapHandle>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => setIndex(0), [reduced]);
  const [compact, setCompact] = useState(
    () => matchMedia("(max-width: 700px)").matches,
  );
  useEffect(() => {
    const query = matchMedia("(max-width: 700px)");
    const update = () => setCompact(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <div className="faculty-swap">
      <div className="faculty-swap-stage">
        <CardSwap
          key={String(reduced)}
          ref={deck}
          label="Faculty mentors"
          width={compact ? 300 : 420}
          height={compact ? 410 : 460}
          cardDistance={compact ? 24 : 42}
          verticalDistance={compact ? 28 : 36}
          visibleCards={3}
          delay={4000}
          autoplay={playing && !paused && !reduced}
          pauseOnHover
          draggable={!reduced}
          intro={!reduced}
          bounce={0.2}
          parallax={reduced ? 0 : 0.1}
          hoverSpread={0.05}
          skewAmount={4}
          cardRadius={14}
          onChange={setIndex}
          onCardClick={(i) => onSelect(members[i])}
        >
          {members.map((member) => (
            <Card key={member.id} className="faculty-swap-card">
              {member.photo && (
                <img
                  src={member.photo}
                  alt={member.name}
                  draggable={false}
                  style={{
                    objectPosition: member.photoPosition,
                    objectFit: member.photoFit,
                  }}
                />
              )}
              <div className="faculty-swap-caption">
                <p className="mono">{member.position}</p>
                <h3>{member.name}</h3>
                {member.branch && <p>{member.branch}</p>}
              </div>
            </Card>
          ))}
        </CardSwap>
      </div>
      <div className="faculty-swap-controls">
        <button
          type="button"
          onClick={() => deck.current?.prev()}
          aria-label="Previous faculty member"
        >
          ←
        </button>
        <span className="mono" role="status" aria-live="polite">
          {index + 1} / {members.length}
        </span>
        <button
          type="button"
          onClick={() => deck.current?.next()}
          aria-label="Next faculty member"
        >
          →
        </button>
        {!reduced && (
          <button
            type="button"
            className="faculty-swap-play"
            onClick={() => setPlaying(!playing)}
            aria-label={
              playing
                ? "Pause automatic card swapping"
                : "Resume automatic card swapping"
            }
          >
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </div>
    </div>
  );
}
