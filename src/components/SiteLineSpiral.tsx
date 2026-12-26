import { useEffect, useLayoutEffect, useRef, useState } from "react";
import LineSpiral from "./reactbits/LineSpiral";
import { useReducedMotion } from "./hooks";
import "./SiteLineSpiral.css";

const colors = ["#f2f5ff", "#7fb2ff", "#00bfff"];

export function SiteLineSpiral() {
  const background = useRef<HTMLDivElement>(null);
  const contentInset = useRef(0);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(true);
  useLayoutEffect(() => {
    const node = background.current!;
    const header = document.querySelector<HTMLElement>(".header");
    if (!header) return;
    let frame = 0;
    let headerBottom = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      const clearance = Math.max(0, Math.min(innerHeight, headerBottom - scrollY));
      contentInset.current = clearance / Math.max(1, innerHeight);
      if (clearance === previous) return;
      previous = clearance;
      node.style.setProperty("--spiral-nav-clearance", `${clearance}px`);
    };
    const measure = () => {
      cancelAnimationFrame(frame);
      headerBottom = header.getBoundingClientRect().bottom + scrollY;
      update();
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(header);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", measure);
    };
  }, []);
  useEffect(() => {
    const update = () => {
      setPaused(!!document.querySelector(".boot, dialog[open], .guardian"));
    };
    const observer = new MutationObserver((changes) => {
      // Decoding each word changes text nodes. Only overlays affect animation.
      if (changes.some((change) =>
        change.type === "attributes" ||
        [...change.addedNodes, ...change.removedNodes].some(
          (node) => node instanceof Element && node.matches(".boot, dialog, .guardian"),
        )
      )) update();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    update();
    return () => {
      observer.disconnect();
    };
  }, []);
  return (
    <div ref={background} className="site-line-spiral" aria-hidden="true">
      <LineSpiral
        colors={colors}
        lines={6}
        layers={3}
        twist={0.8}
        speed={1}
        spin={0.2}
        streaks={0.6}
        glow={0.6}
        warp={0}
        brightness={0.8}
        opacity={0.45}
        intro={false}
        mouseInteraction
        clickBurst
        balanced
        contentInsetRef={contentInset}
        paused={paused || reduced}
        dpr={1}
      />
    </div>
  );
}
