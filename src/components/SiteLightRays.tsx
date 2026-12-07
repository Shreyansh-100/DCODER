import { useEffect, useState } from "react";
import LightRays from "./reactbits/LightRays";
import { useReducedMotion } from "./hooks";
import { useLocation } from "react-router-dom";

export function SiteLightRays() {
  const reduced = useReducedMotion();
  const location = useLocation();
  const [labReady, setLabReady] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const awaitingGuardian =
    location.pathname === "/projects" && !reduced && labReady !== location.key;
  useEffect(() => {
    const update = () => {
      setPaused(!!document.querySelector("dialog[open], .boot, .guardian"));
      setLabReady(
        document.querySelector('.lab-hero[data-entrance="complete"]')
          ? location.key
          : null,
      );
    };
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open", "data-entrance"],
    });
    update();
    return () => observer.disconnect();
  }, [location.key]);
  return (
    <div
      className="site-light-rays"
      data-awaiting-guardian={awaitingGuardian ? "" : undefined}
      aria-hidden="true"
    >
      <LightRays
        raysOrigin="top-right"
        raysColor="#ffffff"
        raysSpeed={reduced ? 0 : 1}
        lightSpread={0.5}
        rayLength={3}
        glow={0.65}
        haze={0.25}
        followMouse={!reduced}
        mouseInfluence={0.1}
        rayDensity={1.4}
        raySharpness={0.55}
        fadeDistance={1.05}
        saturation={1.4}
        pulsating={!reduced}
        cursorShadow={false}
        clickPulse={false}
        maxDevicePixelRatio={1}
        intro={!reduced}
        paused={paused || awaitingGuardian}
      />
    </div>
  );
}
