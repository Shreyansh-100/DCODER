import type { ComponentType, HTMLAttributes } from "react";
declare const LineSpiral: ComponentType<
  HTMLAttributes<HTMLDivElement> & {
    colors?: string[];
    balanced?: boolean;
    contentInsetRef?: { readonly current: number };
    colorSpread?: number;
    colorSpeed?: number;
    direction?: "clockwise" | "counterclockwise";
    thickness?: number;
    depth?: number;
    blur?: number;
    grain?: number;
    fade?: number;
    variation?: number;
    mouseStrength?: number;
    lightMode?: boolean;
    lines?: number;
    layers?: number;
    twist?: number;
    speed?: number;
    spin?: number;
    streaks?: number;
    glow?: number;
    warp?: number;
    brightness?: number;
    opacity?: number;
    intro?: boolean;
    mouseInteraction?: boolean;
    clickBurst?: boolean;
    paused?: boolean;
    dpr?: number;
  }
>;
export default LineSpiral;
