import type { ComponentType, ReactNode, CSSProperties } from "react";
export const ScrollStackItem: ComponentType<{
  children: ReactNode;
  itemClassName?: string;
  style?: CSSProperties;
}>;
declare const ScrollStack: ComponentType<{
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemStackDistance?: number;
  stackPosition?: string | number;
  itemScale?: number;
  baseScale?: number;
  dimAmount?: number;
  blurAmount?: number;
  tiltAmount?: number;
  rotationAmount?: number;
  holdDistance?: number;
  smoothScroll?: boolean;
  snap?: boolean;
  useWindowScroll?: boolean;
}>;
export default ScrollStack;
