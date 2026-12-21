import type { ReactNode } from "react";

interface PointerStageProps {
  as?: "div" | "section" | "span";
  className: string;
  children: ReactNode;
}

// Keep the tracking surface stationary while its children move.
export function PointerStage({ as: Tag = "div", className, children }: PointerStageProps) {
  return <Tag className={`pointer-stage ${className}`}>{children}</Tag>;
}
