"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const revealAllVisibleOrPassed = () => {
      const revealEls = document.querySelectorAll(".reveal:not(.in-view)");
      const viewportHeight = window.innerHeight || 800;
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportHeight + 60) {
          el.classList.add("in-view");
        }
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("in-view");
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 140px 0px" }
    );

    const observeElements = () => {
      revealAllVisibleOrPassed();
      const revealEls = document.querySelectorAll(".reveal:not(.in-view)");
      revealEls.forEach((el) => io.observe(el));
    };

    observeElements();
    const timer = setTimeout(observeElements, 250);
    window.addEventListener("scroll", revealAllVisibleOrPassed, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", revealAllVisibleOrPassed);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
