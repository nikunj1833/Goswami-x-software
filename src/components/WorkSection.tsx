import Link from "next/link";
import TiltCard3D from "./TiltCard3D";
import { EarnProVisual, SmartAlarmVisual } from "./ProductVisuals";

const ledgerProjects = [
  {
    id: "employee-management",
    number: "03",
    category: "Business Web App",
    title: "Employee Management System",
    summary: "Role-based authentication, team records workflow, and live Firebase database sync.",
    tags: ["React.js", "Firebase Auth", "Cloud DB"],
  },
  {
    id: "ecommerce-cart",
    number: "04",
    category: "Web Application",
    title: "E-Commerce Cart",
    summary: "Reactive shopping cart state, live line-item totals, discount calculation, and responsive checkout UI.",
    tags: ["React.js", "JavaScript", "State Architecture"],
  },
  {
    id: "movie-browser",
    number: "05",
    category: "Web Application",
    title: "Movie Browser",
    summary: "External RESTful film API integration with low-friction search, category filters, and media cards.",
    tags: ["React.js", "REST API", "Responsive UI"],
  },
  {
    id: "meal-finder",
    number: "06",
    category: "Web Application",
    title: "Meal Finder",
    summary: "Recipe discovery interface with ingredient breakdowns and step-by-step preparation flows.",
    tags: ["React.js", "Recipe API", "UI Design"],
  },
  {
    id: "rn-developer-platform",
    number: "07",
    category: "Web Platform",
    title: "RN Developer Web Platform",
    summary: "Next.js App Router multi-page site with JSON-LD structured data, Firestore idempotency, and dual dispatch.",
    tags: ["Next.js", "TypeScript", "Firestore"],
  },
];

export default function WorkSection() {
  return (
    <section
      id="work"
      className="section-beam border-b"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "var(--bg-deep)",
      }}
    >
      <div className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="reveal flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end" style={{ borderColor: "var(--line)" }}>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Selected Work · 07 Shipped Builds
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.65rem]"
              style={{ color: "var(--fg)" }}
            >
              Real software built from scratch
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium transition-opacity hover:opacity-80 shrink-0"
            style={{ color: "var(--accent)" }}
          >
            Inspect complete technical archive →
          </Link>
        </div>

        {/* Flagship 01: EarnPro */}
        <div data-scroll-3d="stage" className="scroll-3d-stage mt-10">
          <TiltCard3D maxTilt={2.8} className="reveal slab-3d premium-bevel rounded-2xl p-6 sm:p-8 lg:p-10 surface-card">
          <article className="relative overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-4 hidden select-none font-serif text-[6.5rem] leading-none lg:block"
            style={{ color: "var(--fg)", opacity: 0.035 }}
          >
            01
          </span>
          <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="relative">
              <div className="studio-spotlight" aria-hidden="true" />
              <div className="relative">
                <EarnProVisual />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold" style={{ color: "var(--accent)" }}>
                  01
                </span>
                <span className="h-px w-5" style={{ backgroundColor: "var(--line-strong)" }} />
                <span className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--fg-soft)" }}>
                  Mobile Application
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-medium sm:text-4xl" style={{ color: "var(--fg)" }}>
                EarnPro
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-[1.7]" style={{ color: "var(--fg-soft)" }}>
                A React Native rewards and task application engineered around reusable UI primitives,
                responsive navigation transitions, device haptic feedback, and cloud-synced user state
                backed by Firebase.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["React Native", "Firebase", "Mobile UI", "Haptics"].map((tag) => (
                  <span
                    key={tag}
                    className="chip-3d rounded-md px-2.5 py-1 font-mono text-[11px]"
                    style={{ color: "var(--fg)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t pt-5" style={{ borderColor: "var(--line)" }}>
                <Link
                  href="/portfolio#earnpro"
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium transition-opacity hover:opacity-80"
                  style={{ color: "var(--accent)" }}
                >
                  Read technical breakdown <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
          </article>
          </TiltCard3D>
        </div>

        {/* Flagship 02: SmartAlarm */}
        <div data-scroll-3d="stage" className="scroll-3d-stage mt-8">
          <TiltCard3D maxTilt={2.8} className="reveal reveal-delay-1 slab-3d premium-bevel rounded-2xl p-6 sm:p-8 lg:p-10 surface-card">
          <article className="relative overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 -top-4 hidden select-none font-serif text-[6.5rem] leading-none lg:block"
            style={{ color: "var(--fg)", opacity: 0.035 }}
          >
            02
          </span>
          <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold" style={{ color: "var(--accent)" }}>
                  02
                </span>
                <span className="h-px w-5" style={{ backgroundColor: "var(--line-strong)" }} />
                <span className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--fg-soft)" }}>
                  Native Android Utility
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-medium sm:text-4xl" style={{ color: "var(--fg)" }}>
                SmartAlarm
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-[1.7]" style={{ color: "var(--fg-soft)" }}>
                A native Android alarm system leveraging Kotlin, Android AlarmManager, and Notifee
                foreground channels — built to handle strict OS power policies, background scheduling,
                and persistent trigger state reliably.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Kotlin", "Android SDK", "AlarmManager", "Notifee"].map((tag) => (
                  <span
                    key={tag}
                    className="chip-3d rounded-md px-2.5 py-1 font-mono text-[11px]"
                    style={{ color: "var(--fg)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t pt-5" style={{ borderColor: "var(--line)" }}>
                <Link
                  href="/portfolio#smartalarm"
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium transition-opacity hover:opacity-80"
                  style={{ color: "var(--accent)" }}
                >
                  Read technical breakdown <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="studio-spotlight" aria-hidden="true" />
              <div className="relative">
                <SmartAlarmVisual />
              </div>
            </div>
          </div>
          </article>
          </TiltCard3D>
        </div>

        {/* Builds 03–07: Engineering Ledger */}
        <div className="reveal mt-10">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--fg-soft)" }}>
              Additional Verified Builds (03 — 07)
            </p>
            <span className="hidden font-mono text-[11px] sm:inline" style={{ color: "var(--fg-soft)" }}>
              Web Software &amp; Internal Tools
            </span>
          </div>

          <div
            className="divide-y rounded-xl border"
            style={{
              borderColor: "var(--line)",
              backgroundColor: "var(--bg-soft)",
            }}
          >
            {ledgerProjects.map((project, idx) => (
              <Link
                key={project.id}
                href={`/portfolio#${project.id}`}
                className="reveal group grid gap-3 p-5 transition-colors duration-300 hover:bg-[var(--surface)] md:grid-cols-[3rem_14rem_1fr_auto] md:items-center md:gap-6"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <span className="font-mono text-xs font-semibold" style={{ color: "var(--accent)" }}>
                  {project.number}
                </span>

                <div className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                  <h3 className="font-serif text-lg font-medium transition-colors duration-300 group-hover:text-[var(--accent)]" style={{ color: "var(--fg)" }}>
                    {project.title}
                  </h3>
                  <p className="font-mono text-[11px]" style={{ color: "var(--fg-soft)" }}>
                    {project.category}
                  </p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-2 md:justify-end">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="chip-3d rounded px-2 py-0.5 font-mono text-[10px]"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      {tag}
                    </span>
                  ))}
                  <span
                    className="ml-1 font-mono text-xs transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
