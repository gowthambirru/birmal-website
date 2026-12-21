"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to Top"
      className="switch-in fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-brand-pine text-white border border-white/20 flex items-center justify-center shadow-soft-lg hover:bg-brand-emerald transition-colors"
    >
      <ChevronUp className="w-5 h-5" strokeWidth={2.25} />
    </button>
  );
}
