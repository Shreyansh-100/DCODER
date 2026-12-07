import { useEffect, useRef } from "react";

// Original CSS atmosphere: no shaders, remote assets or permanent render loop.
export function HorizonBloom({ fitIntro = false }: { fitIntro?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fitIntro) return;
    const node = root.current!;
    let intro: HTMLElement | null = null;
    const header = document.querySelector<HTMLElement>(".header");
    const measure = () => {
      if (intro)
        node.style.height = `${intro.offsetHeight + (header?.offsetHeight ?? 0) + (document.querySelector<HTMLElement>(".demo-notice")?.offsetHeight ?? 0)}px`;
    };
    const resize = new ResizeObserver(measure);
    const find = () => {
      intro = document.querySelector<HTMLElement>("main .page-hero");
      if (!intro) return;
      resize.observe(intro);
      if (header) resize.observe(header);
      measure();
      mutation.disconnect();
    };
    const mutation = new MutationObserver(find);
    mutation.observe(document.getElementById("main")!, {
      childList: true,
      subtree: true,
    });
    find();
    return () => {
      mutation.disconnect();
      resize.disconnect();
    };
  }, [fitIntro]);
  useEffect(() => {
    const node = root.current!;
    const layer = scene.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let visible = true;
    let frame = 0;
    let last = 0;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      x = y = tx = ty = 0;
      layer.style.transform = "";
    };
    const draw = (now: number) => {
      frame = 0;
      if (!visible || document.hidden || reduce.matches) return stop();
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const damping = 1 - Math.exp(-dt * 7);
      x += (tx - x) * damping;
      y += (ty - y) * damping;
      layer.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      if (import.meta.env.DEV)
        node.dataset.frames = String(Number(node.dataset.frames || 0) + 1);
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.03)
        frame = requestAnimationFrame(draw);
      else last = 0;
    };
    const move = (e: PointerEvent) => {
      const element = e.target instanceof Element ? e.target : null;
      // Let the CRT own pointer motion while it is being manipulated.
      // Freezing this layer avoids simultaneous large-surface compositing.
      if (
        element?.closest(".computer") ||
        document.querySelector("dialog[open], .boot")
      ) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
        return;
      }
      if (
        !visible ||
        document.hidden ||
        reduce.matches ||
        !fine.matches ||
        e.pointerType === "touch"
      )
        return;
      tx = (e.clientX / innerWidth - 0.5) * 10;
      ty = (e.clientY / innerHeight - 0.5) * 5;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      node.dataset.visible = String(visible);
      if (!visible) stop();
    });
    observer.observe(node);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", stop);
    reduce.addEventListener("change", stop);
    fine.addEventListener("change", stop);
    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", stop);
      reduce.removeEventListener("change", stop);
      fine.removeEventListener("change", stop);
    };
  }, []);
  return (
    <div
      className={`horizon-bloom${fitIntro ? " horizon-bloom--intro" : ""}`}
      ref={root}
      aria-hidden="true"
    >
      <div className="horizon-bloom__scene">
        <div className="horizon-bloom__atmosphere" />
        <div className="horizon-bloom__sun" ref={scene} />
        <div className="horizon-bloom__planet" />
      </div>
    </div>
  );
}
