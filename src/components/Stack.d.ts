import type { ComponentType, ReactNode } from "react";

type StackProps = {
  randomRotation?: boolean;
  sensitivity?: number;
  cards?: ReactNode[];
  animationConfig?: { stiffness: number; damping: number };
  sendToBackOnClick?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  mobileClickOnly?: boolean;
  mobileBreakpoint?: number;
  enableSound?: boolean;
  onCardChange?: ((cardId: number, manual: boolean) => void) | null;
};

declare const Stack: ComponentType<StackProps>;
export default Stack;
