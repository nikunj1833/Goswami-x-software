const stackGroups = [
  {
    group: "Mobile & Native Android",
    items: ["Kotlin", "React Native", "Android Studio", "ADB Debugging", "AlarmManager", "Notifee", "SQLite / Room"],
  },
  {
    group: "Web & Application Architecture",
    items: ["Next.js App Router", "React.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Zod Validation"],
  },
  {
    group: "Cloud, Data & Store Operations",
    items: ["Firebase Auth", "Cloud Firestore", "RESTful APIs", "Google Play Console", "AAB Signing", "Git & GitHub"],
  },
];

export default function TechStackSection() {
  return (
    <section
      id="stack"
      className="border-b"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "var(--bg-deep)",
      }}
    >
      <div className="mx-auto max-w-[76rem] px-4 py-14 sm:px-6 md:px-10 md:py-18">
        <div className="reveal flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end" style={{ borderColor: "var(--line)" }}>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Verified Toolchain
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium sm:text-3xl" style={{ color: "var(--fg)" }}>
              Core technologies in production
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm" style={{ color: "var(--fg-soft)" }}>
            Practical languages, native SDKs, and cloud backends used across real shipped projects.
          </p>
        </div>

        <div className="reveal mt-8 grid gap-6 md:grid-cols-3">
          {stackGroups.map((col) => (
            <div
              key={col.group}
              className="rounded-xl border p-5 sm:p-6"
              style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-soft)" }}
            >
              <h3 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                {col.group}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {col.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border px-2.5 py-1 font-mono text-xs"
                    style={{
                      borderColor: "var(--line)",
                      backgroundColor: "var(--bg-deep)",
                      color: "var(--fg)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
