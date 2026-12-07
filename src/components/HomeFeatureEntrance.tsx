import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "./hooks";

export function HomeFeatureEntrance({
  from,
  children,
}: {
  from: "left" | "right";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reveal = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = ref.current!;
    let animation: Animation | undefined;
    let observer: IntersectionObserver | undefined;
    const finish = () => {
      node.style.opacity = "1";
      node.dataset.entered = "true";
      animation?.cancel();
      observer?.disconnect();
    };
    reveal.current = finish;
    if (reduced || node.dataset.entered === "true") {
      finish();
      return;
    }
    node.style.opacity = "0";
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || node.dataset.entered === "true") return;
        observer?.disconnect();
        const distance =
          Math.min(280, innerWidth * 0.28) * (from === "right" ? 1 : -1);
        animation = node.animate(
          [
            { opacity: 0, transform: `translate3d(${distance}px,0,0)` },
            { opacity: 1, transform: "translate3d(0,0,0)" },
          ],
          {
            duration: 900,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both",
          },
        );
        animation.onfinish = finish;
      },
      { threshold: 0.08, rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(node);
    return () => {
      observer?.disconnect();
      animation?.cancel();
      node.style.opacity = "";
    };
  }, [from, reduced]);
  return (
    <div
      ref={ref}
      className="home-feature-entry"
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
