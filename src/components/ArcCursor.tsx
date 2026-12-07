import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Original D_CODER effect, inspired by the public Arc Cursor preview.
// No React Bits Pro source is used. The native pointer always remains visible.
export function ArcCursor() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [host, setHost] = useState<HTMLElement>(document.body);
  useEffect(() => {
    const update = () =>
      setHost(
        document.querySelector<HTMLDialogElement>("dialog[open]") ??
          document.body,
      );
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    update();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const node = canvas.current!;
    const context = node.getContext("2d");
    if (!context) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const forced = matchMedia("(forced-colors: active)");
    let frame = 0;
    let last = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let arrived = false;
    let lastMove = 0;
    const points: { x: number; y: number; time: number }[] = [];
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      arrived = false;
      points.length = 0;
      context.clearRect(0, 0, node.width, node.height);
      node.dataset.active = "false";
    };
    const enabled = () => fine.matches && !reduce.matches && !forced.matches;
    const resize = () => {
      clear();
      // Bound upload/compositing cost independently of viewport resolution.
      node.width = 384;
      node.height = 384;
    };
    const draw = (now: number) => {
      frame = 0;
      if (document.hidden || !enabled()) return clear();
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const follow = 1 - Math.exp(-dt / 0.028);
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      const previous = points.at(-1);
      if (
        now - lastMove < 100 &&
        (!previous || Math.hypot(x - previous.x, y - previous.y) > 1.5)
      )
        points.push({ x, y, time: now });
      while (
        points.length &&
        (now - points[0].time > 260 ||
          points.length > 36 ||
          Math.hypot(points[0].x - x, points[0].y - y) > 170)
      )
        points.shift();
      context.clearRect(0, 0, node.width, node.height);
      const originX = Math.round(x - 192);
      const originY = Math.round(y - 192);
      node.style.transform = `translate3d(${originX}px,${originY}px,0)`;
      if (points.length > 1) {
        const head = points.at(-1)!;
        const tail = points[0];
        const glow = context.createLinearGradient(
          tail.x - originX,
          tail.y - originY,
          head.x - originX + 0.1,
          head.y - originY,
        );
        glow.addColorStop(0, "#00bfff00");
        glow.addColorStop(0.4, "#00bfff77");
        glow.addColorStop(1, "#9ce9ff");
        const path = new Path2D();
        points.forEach((p, i) => {
          const amount = Math.sin((i / (points.length - 1)) * Math.PI) * 2.3;
          const jitter =
            Math.sin(i * 2.7 + Math.floor(now / 65) * 1.8) * amount;
          const px = p.x - originX + jitter;
          const py = p.y - originY - jitter * 0.7;
          if (i === 0) path.moveTo(px, py);
          else path.lineTo(px, py);
        });
        context.globalAlpha = Math.min(
          1,
          Math.max(0, (260 - (now - head.time)) / 150),
        );
        context.lineCap = "round";
        context.lineJoin = "round";
        context.strokeStyle = glow;
        context.lineWidth = 1.5;
        context.shadowColor = "#00bfff";
        context.shadowBlur = 8;
        context.stroke(path);
        context.shadowBlur = 0;
        context.lineWidth = 0.5;
        context.stroke(path);
        context.globalAlpha = 1;
      }
      if (import.meta.env.DEV)
        node.dataset.frames = String(Number(node.dataset.frames || 0) + 1);
      node.dataset.active = points.length > 1 ? "true" : "false";
      if (points.length) frame = requestAnimationFrame(draw);
      else clear();
    };
    const move = (event: PointerEvent) => {
      const element = event.target instanceof Element ? event.target : null;
      const text = element?.closest(
        "input, textarea, select, [contenteditable], [role=textbox]",
      );
      if (
        !enabled() ||
        event.pointerType === "touch" ||
        document.hidden ||
        document.querySelector(".boot") ||
        text ||
        window.getSelection()?.toString()
      )
        return clear();
      const bounds =
        host === document.body ? null : host.getBoundingClientRect();
      targetX = event.clientX - (bounds?.left ?? 0);
      targetY = event.clientY - (bounds?.top ?? 0);
      lastMove = performance.now();
      if (!arrived) {
        x = targetX;
        y = targetY;
        arrived = true;
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = (e: PointerEvent) => {
      if (!e.relatedTarget) clear();
    };
    const visibility = () => {
      if (document.hidden) clear();
    };
    resize();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    window.addEventListener("resize", resize);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("selectionchange", clear);
    fine.addEventListener("change", clear);
    reduce.addEventListener("change", clear);
    forced.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("resize", resize);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("selectionchange", clear);
      fine.removeEventListener("change", clear);
      reduce.removeEventListener("change", clear);
      forced.removeEventListener("change", clear);
    };
  }, [host]);
  const layer = (
    <div className="arc-cursor-layer" aria-hidden="true">
      <canvas
        ref={canvas}
        className="arc-cursor"
        aria-hidden="true"
        data-active="false"
      />
    </div>
  );
  return createPortal(layer, host);
}
