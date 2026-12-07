import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "./hooks";
let played = false;
function alreadyPlayed() {
  try {
    return played || sessionStorage.getItem("dcoder-boot") === "1";
  } catch {
    return played;
  }
}
export function Boot() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(() => !alreadyPlayed());
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    if (!active) return;
    let raf = 0;
    let finished = false;
    const prior = document.activeElement as HTMLElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const content = document.getElementById("site");
    if (content) content.inert = true;
    const finish = () => {
      if (finished) return;
      finished = true;
      played = true;
      try {
        sessionStorage.setItem("dcoder-boot", "1");
      } catch {
        /* storage optional */
      }
      cancelAnimationFrame(raf);
      setActive(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", key);
    if (reduced) finish();
    const duration = 7000;
    const timer = setTimeout(finish, duration);
    const node = canvas.current!;
    const ctx = node.getContext("2d");
    let w = 0,
      h = 0;
    let streams: {
      x: number;
      speed: number;
      delay: number;
      interval: number;
      blue: boolean;
      opacity: number;
      digits: number[];
    }[] = [];
    let glyphs: HTMLCanvasElement[] = [];
    let dpr = 1;
    const makeGlyphs = () => {
      glyphs = ["#f5f5f5", "#00bfff"].flatMap((color) =>
        ["0", "1"].map((digit) => {
          const sprite = document.createElement("canvas");
          sprite.width = 18 * dpr;
          sprite.height = 24 * dpr;
          const paint = sprite.getContext("2d")!;
          paint.setTransform(dpr, 0, 0, dpr, 0, 0);
          paint.font = '500 16px "IBM Plex Mono", monospace';
          paint.fillStyle = color;
          paint.fillText(digit, 1, 18);
          return sprite;
        }),
      );
    };
    const resize = () => {
      w = innerWidth;
      h = innerHeight;
      dpr = Math.min(devicePixelRatio, 2);
      node.width = w * dpr;
      node.height = h * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (ctx) {
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, w, h);
      }
      makeGlyphs();
      const rows = Math.max(1, Math.floor((h - 24) / 32) + 1);
      streams = Array.from({ length: Math.ceil(w / 38) }, (_, i) => {
        const delay = 0.35 + Math.random() * 0.25;
        const speed = h / (0.85 + Math.random() * 0.25);
        const lastTarget = h - 24 - (rows - 1) * 32;
        const fillBy = 5.8 + Math.random() * 0.35;
        return {
          x: i * 38 + 8,
          speed,
          delay,
          // Release separate drops; later drops land on higher rows of the pile.
          interval:
            (fillBy - delay - (lastTarget + 24) / speed) /
            Math.max(1, rows - 1),
          blue: Math.random() < 0.06,
          opacity: 0.65 + Math.random() * 0.35,
          digits: Array.from({ length: rows }, () =>
            Math.random() > 0.5 ? 1 : 0,
          ),
        };
      });
    };
    resize();
    window.addEventListener("resize", resize);
    document.fonts.load('500 16px "IBM Plex Mono"').then(() => {
      if (!finished) makeGlyphs();
    });
    const start = performance.now();
    const frame = (now: number) => {
      if (finished) return;
      // The first RAF timestamp can precede effect setup within the same frame.
      const elapsed = Math.max(0, now - start);
      if (elapsed >= duration) {
        finish();
        return;
      }
      if (ctx) {
        // Separate digits fall into a pile, building from the bottom upward.
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, w, h);
        for (const s of streams) {
          for (let row = 0; row < s.digits.length; row++) {
            const fallingFor = elapsed / 1000 - s.delay - row * s.interval;
            if (fallingFor < 0) continue;
            const target = h - 24 - row * 32;
            const y = Math.min(s.speed * fallingFor - 24, target);
            if (y <= -24) continue;
            ctx.globalAlpha = s.opacity;
            ctx.drawImage(
              glyphs[(s.blue ? 2 : 0) + s.digits[row]],
              Math.round(s.x),
              Math.round(y),
              18,
              24,
            );
          }
        }
      }
      node.parentElement!.style.opacity = String(
        elapsed < duration - 700 ? 1 : 1 - (elapsed - duration + 700) / 700,
      );
      raf = requestAnimationFrame(frame);
    };
    if (!reduced) raf = requestAnimationFrame(frame);
    return () => {
      finished = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", key);
      document.body.style.overflow = oldOverflow;
      if (content) content.inert = false;
      prior?.focus();
    };
  }, [active, reduced]);
  return active ? (
    <div
      className="boot"
      aria-label="Binary boot sequence. Press Escape to skip."
      role="status"
    >
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  ) : null;
}
