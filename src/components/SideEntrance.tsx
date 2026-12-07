import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "./hooks";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function SideEntrance({
  from,
  children,
  className = "home-feature-entry",
}: {
  from: "left" | "right";
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reveal = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = ref.current!;
    const settle = () => {
      node.style.opacity = "1";
      node.style.transform = "none";
      node.dataset.entered = "true";
    };
    reveal.current = settle;
    if (reduced) {
      settle();
      return;
    }
    let frame = 0;
    let nearby = false;
    const update = () => {
      frame = 0;
      if (node.contains(document.activeElement)) {
        settle();
        return;
      }
      // Horizontal transforms preserve these vertical bounds. The same progress
      // reverses naturally when scrolling back, with a still reading area between edges.
      const rect = node.getBoundingClientRect();
      const edge = Math.max(1, Math.min(innerHeight * 0.32, rect.height * 0.6));
      const progress = Math.min(
        clamp((innerHeight - rect.top) / edge),
        clamp(rect.bottom / edge),
      );
      const eased = progress * progress * (3 - 2 * progress);
      const offset =
        Math.min(280, innerWidth * 0.28) *
        (from === "right" ? 1 : -1) *
        (1 - eased);
      node.style.transform =
        progress === 1 ? "none" : `translate3d(${offset}px,0,0)`;
      node.style.opacity = String(0.25 + 0.75 * eased);
      node.dataset.entered = String(progress === 1);
    };
    const schedule = () => {
      if (nearby && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        nearby = entry.isIntersecting;
        if (nearby) schedule();
      },
      { rootMargin: "200px 0px", threshold: 0 },
    );
    observer.observe(node);
    const resize = new ResizeObserver(schedule);
    resize.observe(node);
    resize.observe(document.documentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    node.addEventListener("focusout", schedule);
    update();
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      node.removeEventListener("focusout", schedule);
      node.style.opacity = "";
      node.style.transform = "";
    };
  }, [from, reduced]);
  return (
    <div
      ref={ref}
      className={`side-entrance ${className}`}
      data-entry-from={from}
      onFocusCapture={(event) => {
        if ((event.target as HTMLElement).matches(":focus-visible"))
          reveal.current();
      }}
    >
      {children}
    </div>
  );
}
