import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "./hooks";
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = ref.current!;
    if (reduced) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.animate(
              [
                { transform: "translateY(22px)", opacity: 0.45 },
                { transform: "translateY(0)", opacity: 1 },
              ],
              { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)" },
            );
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
export function Empty({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="empty">
      <span className="mono blue">{label}</span>
      <h3>{title}</h3>
      <p>{children}</p>
      <span aria-hidden="true" className="empty-corner">
        ↗
      </span>
    </div>
  );
}
