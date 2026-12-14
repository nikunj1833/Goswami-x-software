const workflowSteps = [
  {
    step: "01",
    phase: "Discovery & Spec",
    detail: "Align on target devices, core features, data models, and realistic delivery milestones.",
  },
  {
    step: "02",
    phase: "Architecture & UI",
    detail: "Design responsive screen states, component hierarchies, and reliable navigation flows.",
  },
  {
    step: "03",
    phase: "Direct Build",
    detail: "Hand-write clean, modular Kotlin, React Native, or TypeScript without template bloat.",
  },
  {
    step: "04",
    phase: "Device & Native QA",
    detail: "Inspect performance, edge cases, and native Android behavior via ADB and Android Studio.",
  },
  {
    step: "05",
    phase: "Release & Handoff",
    detail: "Deliver source code, signed AAB builds, Play Console policy guidance, or live deployments.",
  },
];

export default function ApproachSection() {
  return (
    <section
      id="approach"
      className="border-b"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "var(--bg-soft)",
      }}
    >
      <div className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Engineering Workflow
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl"
              style={{ color: "var(--fg)" }}
            >
              Structured delivery from spec to store release
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ color: "var(--fg-soft)" }}>
            A disciplined five-stage lifecycle designed for predictable milestones and maintainable codebases.
          </p>
        </div>

        {/* Connected 3D Stepped Pipeline */}
        <div className="mt-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {workflowSteps.map((item, idx) => (
              <div
                key={item.step}
                className="reveal surface-card group relative flex flex-col rounded-2xl p-5"
                style={{
                  transitionDelay: `${idx * 110}ms`,
                }}
              >
                <div className="flex items-center">
                  <span
                    className="chip-3d relative z-[1] inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-all duration-300 group-hover:border-[var(--accent)] group-hover:shadow-[0_0_0_4px_rgba(var(--accent-rgb),0.14)]"
                    style={{
                      borderColor: "var(--accent)",
                      color: "var(--accent)",
                    }}
                  >
                    {item.step}
                  </span>
                  {idx < workflowSteps.length - 1 && (
                    <span
                      className="ml-3 hidden h-px flex-1 lg:block"
                      style={{ backgroundColor: "var(--line-strong)" }}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-serif text-lg font-medium transition-colors group-hover:text-[var(--accent)]" style={{ color: "var(--fg)" }}>
                  {item.phase}
                </h3>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
