import type { ComponentType, HTMLAttributes } from "react";
declare const GlowCursor: ComponentType<
  HTMLAttributes<HTMLDivElement> & {
    color?: string;
    intensity?: number;
    trailWidth?: number;
    linger?: number;
    glow?: number;
    clickBurst?: boolean;
    theme?: "dark" | "light";
    quality?: "low" | "medium" | "high";
    maxDevicePixelRatio?: number;
    enabled?: boolean;
  }
>;
export default GlowCursor;
