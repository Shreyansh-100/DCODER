import { useEffect, useRef } from "react";
import { useReducedMotion } from "./hooks";
// Focused adaptation of React Bits Decrypted Text's sequential reveal.
// David Haz — MIT + Commons Clause. See docs/THIRD_PARTY_NOTICES.md.
export function DecryptedText({
  text,
  duration = 1400,
  multiline = false,
}: {
  text: string;
  duration?: number;
  multiline?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = ref.current!;
    const parts = Array.from(
      node.querySelectorAll<HTMLSpanElement>(".decrypt-live"),
      (el) => ({
        el,
        text: el.dataset.decryptText ?? text,
        offset: Number(el.dataset.decryptOffset ?? 0),
      }),
    );
    const complete = () => {
      delete node.dataset.decoding;
      parts.forEach((part) => {
        part.el.textContent = part.text;
      });
    };
    if (reduced) {
      complete();
      return;
    }
    let timer: ReturnType<typeof setInterval>;
    let frame = 0;
    let visible = false;
    let started = false;
    const site = document.getElementById("site");
    const paint = (progress: number) => {
      for (const part of parts)
        part.el.textContent = Array.from(part.text, (char, i) =>
          part.offset + i < text.length * progress || char === " "
            ? char
            : "01_/[+-]"[(part.offset + i + frame) % 8],
        ).join("");
    };
    node.dataset.decoding = "true";
    paint(0);
    const start = () => {
      if (started || !visible || site?.inert) return;
      started = true;
      clearInterval(timer);
      frame = 0;
      const startedAt = performance.now();
      timer = setInterval(() => {
        frame++;
        const progress = Math.min(
          1,
          (performance.now() - startedAt) / duration,
        );
        paint(progress);
        if (progress >= 1 || document.hidden) {
          complete();
          clearInterval(timer);
        }
      }, 100);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          start();
          observer.disconnect();
        }
      },
      { threshold: multiline ? 0.15 : 0.8 },
    );
    observer.observe(node);
    const boot = new MutationObserver(start);
    if (site)
      boot.observe(site, { attributes: true, attributeFilter: ["inert"] });
    return () => {
      clearInterval(timer);
      observer.disconnect();
      boot.disconnect();
      complete();
    };
  }, [text, reduced, duration, multiline]);
  if (multiline) {
    let offset = 0;
    return (
      <span className="decrypt decrypt--multiline" ref={ref}>
        <span className="sr-only">{text}</span>
        <span className="decrypt-flow" aria-hidden="true">
          {text.split(/(\s+)/).map((word, i) => {
            const start = offset;
            offset += word.length;
            return /^\s+$/.test(word) ? (
              word
            ) : (
              <span className="decrypt-word" key={i}>
                <span className="decrypt-measure">{word}</span>
                <span
                  className="decrypt-live"
                  data-decrypt-text={word}
                  data-decrypt-offset={start}
                >
                  {word}
                </span>
              </span>
            );
          })}
        </span>
      </span>
    );
  }
  return (
    <span className="decrypt" ref={ref}>
      <span className="decrypt-measure">
        {text}
      </span>
      <span className="decrypt-live" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
