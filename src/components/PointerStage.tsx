"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

interface PointerStageProps {
  as?: "div" | "section" | "span";
  className: string;
  children: ReactNode;
}

const motionQuery = "(min-width: 768px) and (any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

// Pointer capture during a swipe can take the cursor outside the stage.
function coordinate(offset: number, size: number) {
  return Math.max(-1, Math.min(1, (offset / size) * 2 - 1));
}

// Measure the stationary wrapper, so tilting its children never shifts the pointer target.
export function PointerStage({ as: Tag = "div", className, children }: PointerStageProps) {
  const pending = useRef<number | null>(null);

  function reset() {
    if (pending.current !== null) cancelAnimationFrame(pending.current);
    pending.current = null;
  }

  useEffect(() => reset, []);

  function leave({ currentTarget }: PointerEvent<HTMLElement>) {
    reset();
    delete currentTarget.dataset.tracking;
    currentTarget.style.removeProperty("--mx");
    currentTarget.style.removeProperty("--my");
    currentTarget.style.removeProperty("--scene");
  }

  function move({ currentTarget, pointerType, clientX, clientY }: PointerEvent<HTMLElement>) {
    if (pointerType === "touch" || !window.matchMedia(motionQuery).matches) return;
    reset();
    pending.current = requestAnimationFrame(() => {
      pending.current = null;
      const rect = currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = coordinate(clientX - rect.left, rect.width);
      const y = coordinate(clientY - rect.top, rect.height);
      if (!currentTarget.hasAttribute("data-tracking")) currentTarget.dataset.tracking = "";
      if (currentTarget.classList.contains("film-still")) {
        const frame = Math.min(4, Math.floor((x + 1) * 2.5));
        currentTarget.style.setProperty("--scene", String(frame));
      }
      currentTarget.style.setProperty("--mx", x.toFixed(3));
      currentTarget.style.setProperty("--my", y.toFixed(3));
    });
  }

  return (
    <Tag className={`pointer-stage ${className}`} onPointerMove={move} onPointerEnter={move}
      onPointerLeave={leave} onPointerCancel={leave}>
      {children}
    </Tag>
  );
}
