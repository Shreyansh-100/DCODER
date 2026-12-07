import type {
  ForwardRefExoticComponent,
  RefAttributes,
  ReactNode,
  HTMLAttributes,
} from "react";
export interface CardSwapHandle {
  next(): void;
  prev(): void;
}
interface Props {
  children?: ReactNode;
  width?: number;
  height?: number;
  cardDistance?: number;
  verticalDistance?: number;
  depth?: number;
  skewAmount?: number;
  visibleCards?: number;
  delay?: number;
  autoplay?: boolean;
  pauseOnHover?: boolean;
  draggable?: boolean;
  speed?: number;
  bounce?: number;
  parallax?: number;
  hoverSpread?: number;
  dim?: number;
  cardRadius?: number;
  intro?: boolean;
  theme?: "dark" | "light";
  label?: string;
  onCardClick?: (index: number) => void;
  onChange?: (index: number) => void;
  className?: string;
}
declare const CardSwap: ForwardRefExoticComponent<
  Props & RefAttributes<CardSwapHandle>
>;
export const Card: ForwardRefExoticComponent<
  HTMLAttributes<HTMLDivElement> & RefAttributes<HTMLDivElement>
>;
export default CardSwap;
