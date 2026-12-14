import Link from "next/link";
import TiltCard3D from "./TiltCard3D";

const directStandards = [
  "Speak directly with the engineer writing and testing your codebase",
  "Every component built cleanly around your product rather than cloned templates",
  "Native-level Android debugging using ADB and Android Studio",
  "Clear milestones, honest technical trade-offs, and full source ownership",
];

const avoidedPatterns = [
  "No account managers translating requirements through ticket queues",
  "No portfolios padded with copied tutorials or fabricated client logos",
  "No bloated dependency trees driving unnecessary hosting or maintenance costs",
  "No unverified claims or opaque licensing traps at handoff",
];

export default function AboutSection() {
  return (
    <section id="about" className="border-b" style={{ borderColor: "var(--line)" }}>
      <div className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="reveal min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Sole Proprietorship · Since Late 2023
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl"
              style={{ color: "var(--fg)" }}
            >
              Direct engineering without agency overhead
            </h2>

            <div className="mt-5 max-w-[38rem] space-y-4 text-sm sm:text-base leading-[1.75]" style={{ color: "var(--fg-soft)" }}>
              <p>
                RN Developer is the public engineering practice of{" "}
                <strong style={{ color: "var(--fg)" }}>RN SOFTWARE DEVELOPER</strong> — an
                independent software business focused on stable Android applications, 2D casual
                games, and tailored web software.
              </p>
              <p>
                Over 2.5+ years of building products end to end, the priority has stayed consistent:
                clean module boundaries, predictable state management, and native Android verification
                rather than fragile templates or bloated agency layers.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm"
              >
                About RN Developer
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/portfolio"
                className="btn-secondary inline-flex items-center rounded-full px-5 py-2.5 text-xs sm:text-sm"
              >
                Review 7 Builds
              </Link>
            </div>
          </div>

          <div className="reveal reveal-delay-1 space-y-5 min-w-0">
            <TiltCard3D maxTilt={3.2} className="surface-elevated rounded-2xl p-6">
              <p className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                How We Operate
              </p>
              <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm" style={{ color: "var(--fg)" }}>
                {directStandards.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold mt-0.5" style={{ color: "var(--accent)" }}>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TiltCard3D>

            <TiltCard3D maxTilt={3.2} className="surface-card rounded-2xl p-6">
              <p className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--fg-soft)" }}>
                What We Deliberately Avoid
              </p>
              <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm" style={{ color: "var(--fg-soft)" }}>
                {avoidedPatterns.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs opacity-60 mt-0.5">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
}
