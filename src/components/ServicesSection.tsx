import Link from "next/link";
import TiltCard3D from "./TiltCard3D";

const coreServices = [
  {
    number: "01",
    tag: "Mobile Applications",
    title: "Android & Cross-Platform App Development",
    audience: "For founders & businesses launching dependable mobile software",
    description:
      "Native Kotlin and cross-platform React Native applications engineered for crisp performance, Room/SQLite offline storage, system alarms/background tasks, and Firebase or REST cloud sync.",
    deliverables: [
      "Full structured Kotlin or React Native repository",
      "Offline persistence & secure user authentication",
      "Signed production APK & Play Store AAB packaging",
    ],
    link: "/services#android-app-development",
  },
  {
    number: "02",
    tag: "Web & Business Systems",
    title: "Web Platforms & Custom Operational Software",
    audience: "For teams replacing bloated SaaS or slow generic templates",
    description:
      "High-speed Next.js & TypeScript websites, structured SEO architectures, and tailored internal workflows with role-based authentication and full source-code ownership.",
    deliverables: [
      "Responsive mobile-first Next.js & TypeScript codebase",
      "Role-aware internal databases & API integrations",
      "SEO metadata, JSON-LD, sitemap & hardened forms",
    ],
    link: "/services#website-development",
  },
];

const specialistModules = [
  {
    number: "03",
    title: "Casual 2D Android Games",
    tag: "Game Mechanics",
    summary:
      "Touch-first 2D puzzle and arcade gameplay loops with sound integration, score storage, and multi-DPI tuning.",
    link: "/services#game-development",
  },
  {
    number: "04",
    title: "Google Play Console Publishing",
    tag: "Release Support",
    summary:
      "Keystore signing, signed AAB validation, Data Safety questionnaires, content ratings, and testing track guidance.",
    link: "/services#play-store-support",
  },
  {
    number: "05",
    title: "Custom Workflow Tools",
    tag: "Internal Tools",
    summary:
      "Purpose-built record management and operational dashboards engineered around your exact business logic.",
    link: "/services#custom-software",
  },
  {
    number: "06",
    title: "App Maintenance & API Upgrades",
    tag: "Lifecycle Care",
    summary:
      "Target Android SDK compliance upgrades, native crash diagnostics, bug fixes, and startup optimization.",
    link: "/services#app-maintenance",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-beam border-b" style={{ borderColor: "var(--line)" }}>
      <div className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          {/* Sticky Left Editorial Column */}
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Capabilities &amp; Deliverables
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-4xl"
              style={{ color: "var(--fg)" }}
            >
              Engineering disciplines built around real outcomes
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.7]" style={{ color: "var(--fg-soft)" }}>
              From native Android architectures and lightweight 2D mobile games to Next.js web software
              and Play Store readiness — structured clearly with full code handoff.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm">
                Full Services Specification
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="btn-secondary inline-flex items-center rounded-full px-5 py-2.5 text-xs sm:text-sm">
                Discuss scope
              </Link>
            </div>
          </div>

          {/* Right: Asymmetric Structured Service Stack */}
          <div className="space-y-5 min-w-0">
            {coreServices.map((service, idx) => (
              <div key={service.number} data-scroll-3d="stage" className="scroll-3d-stage">
                <TiltCard3D
                  maxTilt={3}
                  className={`reveal ${idx === 1 ? "reveal-delay-1" : ""} slab-3d premium-bevel surface-elevated rounded-2xl p-6 sm:p-8`}
                >
                  <article>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                        {service.number} · {service.tag}
                      </span>
                      <span className="chip-3d rounded-full px-2.5 py-0.5 font-mono text-[10px]" style={{ color: "var(--fg-soft)" }}>
                        Core Discipline
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-medium" style={{ color: "var(--fg)" }}>
                      {service.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs" style={{ color: "var(--fg-soft)" }}>
                      {service.audience}
                    </p>
                    <p className="mt-4 text-sm leading-[1.7]" style={{ color: "var(--fg-soft)" }}>
                      {service.description}
                    </p>

                    <ul className="mt-5 grid gap-2 border-t pt-4 text-xs sm:text-[13px]" style={{ borderColor: "var(--line)", color: "var(--fg)" }}>
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-2">
                      <Link
                        href={service.link}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-opacity hover:opacity-80"
                        style={{ color: "var(--accent)" }}
                      >
                        Review deliverables &amp; scope <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                </TiltCard3D>
              </div>
            ))}

            {/* 2x2 3D Bento Grid for Specialist Capabilities */}
            <div className="reveal reveal-delay-2 grid gap-4 sm:grid-cols-2">
              {specialistModules.map((mod) => (
                <TiltCard3D key={mod.number} maxTilt={4} className="surface-card rounded-2xl">
                  <Link
                    href={mod.link}
                    className="group flex h-full flex-col justify-between p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="chip-3d rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                          {mod.tag}
                        </span>
                        <span className="font-mono text-xs" style={{ color: "var(--fg-soft)" }}>
                          {mod.number}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-lg font-medium transition-colors group-hover:text-[var(--accent)]" style={{ color: "var(--fg)" }}>
                        {mod.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                        {mod.summary}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: "var(--accent)" }}>
                      Scope details <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
