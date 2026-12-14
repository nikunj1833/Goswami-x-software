import Link from "next/link";
import { HeroStudioVisual } from "./ProductVisuals";

const disciplines = [
  "Android Kotlin",
  "React Native",
  "Casual 2D Games",
  "Next.js & TypeScript",
  "Google Play Console",
];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b"
      style={{ borderColor: "var(--line)" }}
    >
      {/* Subtle architectural blueprint grid + 3D perspective studio floor */}
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="grid-floor-3d" aria-hidden="true" />

      <div className="relative mx-auto max-w-[76rem] px-4 pb-16 pt-10 sm:px-6 md:px-10 md:pb-24 md:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          {/* Left: Clear 5-Second Positioning & Action */}
          <div className="min-w-0">
            <div className="hero-enter hero-enter-1 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]"
                style={{ color: "var(--accent)" }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                RN Software Developer
              </span>
              <span className="text-xs" style={{ color: "var(--line-strong)" }}>
                /
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--fg-soft)" }}>
                Independent Engineering Studio
              </span>
            </div>

            <h1
              className="hero-enter hero-enter-2 mt-5 font-serif text-[2rem] leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-[3.75rem]"
              style={{ color: "var(--fg)" }}
            >
              Engineering <span className="accent-highlight italic">Android apps</span>, 2D games
              &amp; custom web software.
            </h1>

            <p
              className="hero-enter hero-enter-3 mt-5 max-w-[36rem] text-[15px] leading-[1.7] sm:text-[17px]"
              style={{ color: "var(--fg-soft)" }}
            >
              Built from scratch by an independent software engineer — native Kotlin utilities,
              cross-platform React Native products, Play Console release pipelines, and Next.js
              platforms shipped directly without agency layers.
            </p>

            <div className="hero-enter hero-enter-4 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
              >
                Start a Project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#work"
                className="btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm"
              >
                Explore Real Work
              </a>
              <Link
                href="/services"
                className="chip-3d inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 font-mono text-xs transition-colors hover:text-[var(--accent)]"
                style={{ color: "var(--fg-soft)" }}
              >
                Services
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            {/* Editorial Capability Signature Strip (Zero Template Stat Boxes) */}
            <div className="hero-enter hero-enter-5 mt-10 border-t pt-5" style={{ borderColor: "var(--line)" }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--fg-soft)" }}>
                Core Practice · Since Late 2023
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs" style={{ color: "var(--fg)" }}>
                {disciplines.map((d, i) => (
                  <span key={d} className="inline-flex items-center gap-2">
                    {i > 0 && (
                      <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                        ·
                      </span>
                    )}
                    <span>{d}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Bespoke 3D Scroll-Driven Studio Hardware Stage */}
          <div className="hero-visual-enter relative min-w-0">
            <div className="studio-spotlight" aria-hidden="true" />
            <div data-scroll-3d="hero" className="scroll-3d-stage relative">
              <HeroStudioVisual />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
