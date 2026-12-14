"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const revealAllVisible = () => {
      const revealEls = document.querySelectorAll(".reveal:not(.in-view)");
      const viewportHeight = window.innerHeight || 800;
      const nearPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (nearPageBottom || (rect.top <= viewportHeight - 24 && rect.bottom >= 0)) {
          el.classList.add("in-view");
        }
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("in-view");
      });
      document.documentElement.style.setProperty("--scroll-progress", "0");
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
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    const observeElements = () => {
      revealAllVisible();
      const revealEls = document.querySelectorAll(".reveal:not(.in-view)");
      revealEls.forEach((el) => io.observe(el));
    };

    // Scroll-scrubbed 3D depth loop (pure GPU transform + top scroll progress bar)
    let scrollRafId = 0;
    const applyScroll3D = () => {
      scrollRafId = 0;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));

      // Disable 3D scrub transforms on narrow screens where stacked vertical flow reads cleaner
      const enableDesktop3D = window.innerWidth >= 768;
      const stages = document.querySelectorAll<HTMLElement>("[data-scroll-3d]");

      stages.forEach((el) => {
        if (!enableDesktop3D) {
          if (el.style.transform) el.style.transform = "";
          return;
        }

        const kind = el.getAttribute("data-scroll-3d");
        const rect = el.getBoundingClientRect();

        if (kind === "hero") {
          // From y=0 downward: gently sweeps in 3D space as visitor scrolls away from hero
          const p = Math.min(1, Math.max(0, window.scrollY / Math.max(420, vh * 0.72)));
          const rx = (p * 11).toFixed(2);
          const ry = (-3 + p * 7).toFixed(2);
          const ty = (-p * 26).toFixed(1);
          const sc = (1 - p * 0.045).toFixed(4);
          el.style.transform = `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${ty}px) scale(${sc})`;
        } else if (kind === "stage") {
          // Normalized offset from viewport center (-1 below, 0 center, +1 above)
          const centerOffset = (vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh * 0.85);
          const clamped = Math.max(-1, Math.min(1, centerOffset));
          // Pitches smoothly into level focus at center, then tilts subtly backward on exit
          const rx = (-clamped * 7.5).toFixed(2);
          const sc = (1 - Math.abs(clamped) * 0.032).toFixed(4);
          const ty = (-clamped * 10).toFixed(1);
          el.style.transform = `perspective(1350px) rotateX(${rx}deg) translateY(${ty}px) scale(${sc})`;
        }
      });
    };

    const onScroll = () => {
      revealAllVisible();
      if (!scrollRafId) {
        scrollRafId = requestAnimationFrame(applyScroll3D);
      }
    };

    // Wait one animation frame so initial opacity:0 paints smoothly before transitioning
    let rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(() => {
        observeElements();
        applyScroll3D();
      });
    });
    const timer = setTimeout(() => {
      observeElements();
      applyScroll3D();
    }, 300);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
