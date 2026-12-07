import {
  Children,
  Fragment,
  useLayoutEffect,
  useRef,
  type ReactNode,
  type CSSProperties,
} from "react";
// Adapted from React Bits ScrollStack (David Haz, MIT + Commons Clause).
// Native window scrolling only: removed glide, wheel interception, snap and blur.
export function ScrollStackItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`scroll-stack-card ${className}`}>
      {children}
      <span className="scroll-stack-card__shade" aria-hidden="true" />
    </div>
  );
}
export function ScrollStack({
  children,
  className = "",
  itemDistance = 80,
  itemStackDistance = 18,
  variant = "default",
}: {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemStackDistance?: number;
  variant?: "default" | "spread" | "layered";
}) {
  const root = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  useLayoutEffect(() => {
    const node = root.current!;
    const slots = Array.from(
      node.querySelectorAll<HTMLElement>(":scope > .scroll-stack__slot"),
    );
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = true,
      disposed = false;
    const cache = new Map<string, string>();
    const write = (key: string, value: string, apply: () => void) => {
      if (cache.get(key) !== value) {
        cache.set(key, value);
        apply();
      }
    };
    const update = () => {
      frame = 0;
      if (document.hidden || !visible) return;
      const view = innerHeight;
      const spread = variant === "spread" && innerWidth >= 1000;
      const heights = slots.map((s) => s.offsetHeight);
      const tops = slots.map((s) => s.getBoundingClientRect().top);
      const pins = heights.map((h, i) =>
        Math.min(
          view * (spread ? 0.16 : 0.1) + i * itemStackDistance,
          view - h - 24,
        ),
      );
      const depths = slots.map(() => 0);
      for (let j = 1; j < slots.length; j++) {
        const start = pins[j - 1] + heights[j - 1];
        const cover = Math.min(
          1,
          Math.max(
            0,
            (start - tops[j]) / Math.max(1, heights[j - 1] - itemStackDistance),
          ),
        );
        for (let i = 0; i < j; i++) depths[i] += cover;
      }
      slots.forEach((slot, i) => {
        write(
          `top${i}`,
          `${pins[i]}px`,
          () => (slot.style.top = `${pins[i]}px`),
        );
        const card = slot.firstElementChild as HTMLElement;
        let transform =
          reduce.matches || depths[i] < 0.0005
            ? ""
            : `scale(${Math.max(variant === "layered" ? 0.9 : 0.96, 1 - depths[i] * (variant === "layered" ? 0.035 : 0.018)).toFixed(4)})`;
        if (spread && !reduce.matches) {
          const raw = Math.min(
            1,
            Math.max(0, (view - tops[i]) / (view * 0.72)),
          );
          const entrance = raw * raw * (3 - 2 * raw);
          const cover = Math.min(1, depths[i]);
          const direction = i % 2 ? 1 : -1;
          const x = direction * (24 + (1 - entrance) * 48) * (1 - cover * 0.3);
          const y = (1 - entrance) * 80 - cover * 14;
          const rotation = direction * ((1 - entrance) * 3 + cover * 0.5);
          const scale = Math.max(0.87, 1 - depths[i] * 0.045);
          transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${rotation.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
        }
        write(
          `transform${i}`,
          transform,
          () => (card.style.transform = transform),
        );
        const dim = reduce.matches
          ? "0"
          : String(
              Math.min(
                spread ? 0.2 : 0.12,
                depths[i] * (spread ? 0.075 : 0.06),
              ),
            );
        write(`dim${i}`, dim, () =>
          card.style.setProperty("--scroll-stack-dim", dim),
        );
      });
    };
    const schedule = () => {
      if (!disposed && !frame && !document.hidden && visible)
        frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(node);
    slots.forEach((s) => observer.observe(s));
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { rootMargin: "150px" },
    );
    intersection.observe(node);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    reduce.addEventListener("change", schedule);
    document.fonts.ready.then(schedule);
    update();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, [items.length, itemStackDistance, variant]);
  return (
    <div
      ref={root}
      className={`scroll-stack${variant !== "default" ? ` scroll-stack--${variant}` : ""} ${className}`}
    >
      {items.map((child, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <div
              className="scroll-stack__gap"
              aria-hidden="true"
              style={{
                height:
                  variant === "spread"
                    ? `max(0px, calc(var(--stack-gap, ${itemDistance}px) - ${(items.length - i) * itemStackDistance}px))`
                    : Math.max(
                        0,
                        itemDistance - (items.length - i) * itemStackDistance,
                      ),
              }}
            />
          )}
          <div
            className="scroll-stack__slot"
            style={
              {
                position: "sticky",
                top: `calc(10vh + ${i * itemStackDistance}px)`,
                marginBottom: (items.length - 1 - i) * itemStackDistance,
                zIndex: i + 1,
              } as CSSProperties
            }
          >
            {child}
          </div>
        </Fragment>
      ))}
      <div aria-hidden="true" className="scroll-stack__end" />
    </div>
  );
}
