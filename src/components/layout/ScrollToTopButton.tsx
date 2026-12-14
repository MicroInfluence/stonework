"use client";

import { ChevronUp } from "lucide-react";

export function ScrollToTopButton() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="inline-flex h-11 w-11 items-center justify-center bg-canvas text-obsidian shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-gold"
    >
      <ChevronUp className="h-5 w-5" />
    </button>
  );
}
