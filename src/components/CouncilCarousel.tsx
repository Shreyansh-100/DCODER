import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Member } from "../data/types";
import { useReducedMotion } from "./hooks";

// Circular placement, critical spring and sampled momentum adapted from React
// Bits CircularCarousel (David Haz, MIT + Commons Clause). The existing flat
// member cards and dossier callback are retained. See THIRD_PARTY_NOTICES.md.
export function CouncilCarousel({
  members,
  onSelect,
  paused = false,
  label = "Core council",
  layout = "circular",
}: {
  members: Member[];
  onSelect: (member: Member) => void;
  paused?: boolean;
  label?: string;
  layout?: "circular" | "three";
}) {
  const [index, setIndex] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const actions = useRef({
    go: (_: number) => {},
    down: (_: React.PointerEvent) => {},
    move: (_: React.PointerEvent) => {},
    up: (_: React.PointerEvent) => {},
  });
  const suppressClick = useRef(false);
  const focusNext = useRef(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (focusNext.current) {
      cards.current[index]?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [index]);
  useLayoutEffect(() => {
    const node = stage.current!;
    const count = members.length;
    if (!count) return;
    const wrap = (n: number) => ((n % count) + count) % count;
    let position = index,
      goal = index,
      velocity = 0,
      frame = 0,
      last = 0;
    const step = layout === "three" ? Math.PI / 9 : (Math.PI * 2) / count;
    let radius = 650,
      visible = true;
    let drag: {
      id: number;
      x: number;
      y: number;
      origin: number;
      latest: number;
      time: number;
      velocity: number;
      moved: boolean;
      samples: { time: number; position: number }[];
      originDelta: number;
    } | null = null;
    const paint = () => {
      cards.current.forEach((card, i) => {
        if (!card) return;
        const offset = wrap(i - position + count / 2) - count / 2;
        if (layout === "three") {
          const distance = Math.abs(offset);
          const fade = Math.max(0, Math.min(1, (1.8 - distance) / 0.8));
          card.style.transform = `translate3d(${(offset * radius * step).toFixed(2)}px,0,${(-distance * 70).toFixed(2)}px) rotateY(${(-offset * 12).toFixed(2)}deg)`;
          card.style.opacity = String(fade);
          card.style.visibility = fade > 0 ? "visible" : "hidden";
          card.style.zIndex = String(Math.round(100 - distance * 20));
          return;
        }
        const angle = offset * step;
        const facing = Math.cos(angle);
        const rise = (1 - facing) * radius * Math.sin((-5 * Math.PI) / 180);
        // The source cylinder preset puts the front card at z=0 and the
        // remaining cards around a complete ring behind it.
        card.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px,${rise.toFixed(2)}px,${((facing - 1) * radius).toFixed(2)}px) rotateY(${((angle * 180) / Math.PI).toFixed(2)}deg)`;
        card.style.opacity = String(
          1 - 0.55 * Math.pow((1 - facing) / 2, 1.25),
        );
        card.style.visibility = "visible";
        card.style.zIndex = String(Math.round((facing + 1) * 100));
      });
      if (import.meta.env.DEV)
        node.dataset.frames = String(Number(node.dataset.frames || 0) + 1);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      drag = null;
      delete node.dataset.dragging;
      position = goal;
      velocity = 0;
      paint();
    };
    const draw = (now: number) => {
      frame = 0;
      if (!visible || document.hidden || paused) return stop();
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (drag?.moved) position = goal;
      else {
        let remaining = dt;
        const spring = 118;
        const damping = 2 * Math.sqrt(spring);
        while (remaining > 0) {
          const h = Math.min(remaining, 1 / 240);
          velocity += (spring * (goal - position) - damping * velocity) * h;
          position += velocity * h;
          remaining -= h;
        }
        if (Math.abs(goal - position) < 0.0002 && Math.abs(velocity) < 0.003) {
          position = goal;
          velocity = 0;
        }
      }
      paint();
      if (!drag?.moved && position !== goal)
        frame = requestAnimationFrame(draw);
      else last = 0;
    };
    const wake = () => {
      if (!visible || document.hidden || paused) return stop();
      if (reduced) {
        cancelAnimationFrame(frame);
        frame = 0;
        position = goal;
        velocity = 0;
        paint();
        return;
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const go = (value: number) => {
      const next = wrap(value);
      let difference = wrap(next - goal + count / 2) - count / 2;
      if (count === 2 && difference === -1) difference = value > goal ? 1 : -1;
      goal += difference;
      setIndex(next);
      wake();
    };
    actions.current = {
      go,
      down: (e) => {
        if (count < 2 || paused || e.button !== 0) return;
        suppressClick.current = false;
        drag = {
          id: e.pointerId,
          x: e.clientX,
          y: e.clientY,
          origin: position,
          latest: e.clientX,
          time: e.timeStamp,
          velocity: 0,
          moved: false,
          samples: [{ time: e.timeStamp, position }],
          originDelta: 0,
        };
      },
      move: (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        const dx = e.clientX - drag.x,
          dy = e.clientY - drag.y;
        if (!drag.moved) {
          if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
            drag = null;
            return;
          }
          if (Math.abs(dx) < 8) return;
          drag.moved = true;
          drag.originDelta = dx;
          suppressClick.current = true;
          node.setPointerCapture(e.pointerId);
          node.dataset.dragging = "true";
        }
        const pitch = radius * step;
        const elapsed = Math.max(8, e.timeStamp - drag.time);
        drag.velocity = (drag.latest - e.clientX) / pitch / (elapsed / 1000);
        drag.latest = e.clientX;
        drag.time = e.timeStamp;
        goal = drag.origin - (dx - drag.originDelta) / pitch;
        position = goal;
        velocity = 0;
        drag.samples.push({ time: e.timeStamp, position });
        while (
          drag.samples.length > 2 &&
          e.timeStamp - drag.samples[0].time > 110
        )
          drag.samples.shift();
        wake();
      },
      up: (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        const moved = drag.moved;
        const first = drag.samples[0],
          latest = drag.samples.at(-1)!;
        const span = (latest.time - first.time) / 1000;
        const sampled =
          span > 0.008 ? (latest.position - first.position) / span : 0;
        const maxVelocity = 1400 / ((step * 180) / Math.PI);
        velocity =
          e.type === "pointercancel" || reduced
            ? 0
            : Math.max(-maxVelocity, Math.min(maxVelocity, sampled));
        const momentum = Math.max(
          -1,
          Math.min(1, velocity * (0.18 + 0.6 * 1.5) * 0.55),
        );
        if (moved) {
          goal = Math.round(goal + momentum);
          setIndex(wrap(goal));
        }
        drag = null;
        delete node.dataset.dragging;
        if (node.hasPointerCapture(e.pointerId))
          node.releasePointerCapture(e.pointerId);
        if (moved) wake();
      },
    };
    const measure = () => {
      const cardWidth = cards.current[0]?.offsetWidth ?? 270;
      const gap =
        layout === "three"
          ? node.clientWidth < 600
            ? 24
            : 40
          : node.clientWidth < 600
            ? 55
            : 70;
      radius =
        layout === "three"
          ? (cardWidth + gap) / step
          : Math.max(
              (cardWidth + gap) / (2 * Math.sin(Math.PI / Math.max(count, 3))),
              cardWidth * 0.6,
            );
      paint();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) stop();
    });
    intersection.observe(node);
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hide);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", hide);
    };
    // Index changes are handled by the imperative animation, not effect restarts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [members, reduced, paused, layout]);
  if (!members.length) return null;
  return (
    <div
      className={`council-carousel${layout === "three" ? " council-carousel--three" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
        e.preventDefault();
        focusNext.current = !!(e.target as HTMLElement).closest(
          ".council-panel",
        );
        actions.current.go(
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? members.length - 1
              : index + (e.key === "ArrowRight" ? 1 : -1),
        );
      }}
    >
      <div
        ref={stage}
        className="council-carousel__stage"
        onPointerDown={(e) => actions.current.down(e)}
        onPointerMove={(e) => actions.current.move(e)}
        onPointerUp={(e) => actions.current.up(e)}
        onPointerCancel={(e) => actions.current.up(e)}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <div className="council-carousel__wall">
          {members.map((member, i) => (
            <button
              key={member.id}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="council-panel"
              tabIndex={i === index ? 0 : -1}
              aria-current={i === index ? "true" : undefined}
              aria-label={`Open ${member.name}, ${member.position}`}
              onClick={() =>
                i === index ? onSelect(member) : actions.current.go(i)
              }
            >
              <div className="council-panel__front">
                <div className="council-panel__photo">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      style={{
                        objectPosition: member.photoPosition,
                        objectFit: member.photoFit,
                      }}
                      loading="lazy"
                      draggable={false}
                    />
                  ) : (
                    <div className="photo-placeholder mono">
                      MEMBER PHOTO PENDING
                    </div>
                  )}
                </div>
                <div className="council-panel__caption">
                  <span className="mono">{member.position}</span>
                  <h3>{member.name}</h3>
                  <span className="council-panel__arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </div>
              <div className="council-panel__back" aria-hidden="true">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt=""
                    style={{
                      objectPosition: member.photoPosition,
                      objectFit: member.photoFit,
                    }}
                    loading="lazy"
                    draggable={false}
                  />
                ) : (
                  <div className="photo-placeholder mono">
                    MEMBER PHOTO PENDING
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button
          onClick={() => actions.current.go(index - 1)}
          disabled={members.length < 2}
          aria-label="Previous member"
        >
          ←
        </button>
        <span className="mono" role="status" aria-live="polite">
          {index + 1} / {members.length}
        </span>
        <button
          onClick={() => actions.current.go(index + 1)}
          disabled={members.length < 2}
          aria-label="Next member"
        >
          →
        </button>
      </div>
    </div>
  );
}
