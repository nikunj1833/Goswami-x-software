"use client";

import { useEffect, useState } from "react";

export default function FloatingControls() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 480);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      id="toTop"
      type="button"
      aria-label="Back to top"
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 ${
        show
          ? "opacity-100 translate-y-0 pointer-events-auto cursor-pointer"
          : "opacity-0 translate-y-2 pointer-events-none"
      }`}
      style={{
        borderColor: "var(--line-strong)",
        backgroundColor: "var(--surface)",
        color: "var(--accent)",
        boxShadow: "0 10px 25px -8px rgba(0,0,0,0.45)",
      }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
