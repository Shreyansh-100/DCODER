import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function SmoothScrolling() {
  const location = useLocation();
  const instance = useRef<Lenis | null>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(pointer: fine)");
    let destroy: (() => void) | undefined;
    const configure = () => {
      destroy?.();
      destroy = undefined;
      if (motion.matches || !pointer.matches) return;
      const engine = new Lenis({
        autoRaf: true,
        lerp: 0.115,
        smoothWheel: true,
        syncTouch: false,
        stopInertiaOnNavigate: true,
        naiveDimensions: true,
        prevent: (node) =>
          node.matches("dialog, textarea, input, select, [contenteditable]"),
        anchors: true,
      });
      instance.current = engine;
      const keyboard = (event: KeyboardEvent) => {
        if (
          !event.defaultPrevented &&
          !engine.isStopped &&
          [
            "Tab",
            "PageDown",
            "PageUp",
            "Home",
            "End",
            " ",
            "ArrowDown",
            "ArrowUp",
          ].includes(event.key)
        )
          engine.reset();
      };
      const update = () => {
        if (document.hidden || document.querySelector(".boot, dialog[open]")) {
          engine.stop();
        } else engine.start();
      };
      const observer = new MutationObserver((records) => {
        if (
          records.some(
            (record) =>
              record.type === "attributes" ||
              [...record.addedNodes, ...record.removedNodes].some(
                (node) =>
                  node instanceof Element &&
                  (node.matches(".boot, dialog") ||
                    node.querySelector(".boot, dialog")),
              ),
          )
        )
          update();
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["open"],
      });
      document.addEventListener("visibilitychange", update);
      document.addEventListener("keydown", keyboard);
      update();
      destroy = () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", update);
        document.removeEventListener("keydown", keyboard);
        engine.destroy();
        instance.current = null;
      };
    };
    configure();
    motion.addEventListener("change", configure);
    pointer.addEventListener("change", configure);
    return () => {
      destroy?.();
      motion.removeEventListener("change", configure);
      pointer.removeEventListener("change", configure);
    };
  }, []);
  useEffect(() => {
    instance.current?.resize();
    instance.current?.scrollTo(0, { immediate: true, force: true });
  }, [location.pathname]);
  return null;
}
