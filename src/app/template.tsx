"use client";

import { useEffect } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    // Animate only on entry. The exported HTML stays visible without any scripts.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const item = entry.target;
        if (
          entry.isIntersecting &&
          document.documentElement.dataset.motion === "full" &&
          !item.matches(":focus-within")
        ) {
          item.classList.add("in-view");
        }
      }
    });
    document.querySelectorAll("main [data-reveal], main [data-stagger] > *").forEach((item) => {
      observer.observe(item);
    });
    // Translating an item near the viewport edge can briefly take it outside.
    // Rearm only when its animation finishes, so slow scrolling never flickers.
    function rearm(event: AnimationEvent) {
      if (event.animationName === "scroll-in" && event.target instanceof Element) {
        event.target.classList.remove("in-view");
      }
    }
    document.addEventListener("animationend", rearm);
    document.addEventListener("animationcancel", rearm);
    return () => {
      observer.disconnect();
      document.removeEventListener("animationend", rearm);
      document.removeEventListener("animationcancel", rearm);
    };
  }, []);

  return <>{children}</>;
}
