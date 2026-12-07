import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import GlowCursor from "./reactbits/GlowCursor";

export function SiteGlowCursor() {
  const [enabled, setEnabled] = useState(false);
  const [host, setHost] = useState<HTMLElement>(document.body);
  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const forced = matchMedia("(forced-colors: active)");
    const update = () => {
      setEnabled(
        fine.matches &&
          !reduced.matches &&
          !forced.matches &&
          !document.querySelector(".boot"),
      );
      setHost(
        document.querySelector<HTMLDialogElement>("dialog[open]") ??
          document.body,
      );
    };
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    forced.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      forced.removeEventListener("change", update);
    };
  }, []);
  if (!enabled) return null;
  return createPortal(
    <GlowCursor
      className="site-glow-cursor"
      color="#5f8bff"
      intensity={1.3}
      trailWidth={3}
      linger={2.9}
      glow={1.2}
      clickBurst
      theme="dark"
      quality="low"
      maxDevicePixelRatio={1}
      aria-hidden="true"
    />,
    host.isConnected ? host : document.body,
  );
}
