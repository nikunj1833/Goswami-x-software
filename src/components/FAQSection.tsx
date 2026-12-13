import Link from "next/link";

const faqs = [
  {
    q: "What software services does RN Developer provide?",
    a: "RN Developer specializes in Android mobile application development (native Kotlin and cross-platform React Native), casual 2D Android game creation, Google Play Store publishing guidance and Console setup, responsive website development (Next.js & TypeScript), custom business workflow software, and ongoing app maintenance.",
  },
  {
    q: "How does Google Play Store publishing assistance work?",
    a: "We guide creators and businesses through the technical release process: generating signed Android App Bundles (AABs), formatting store graphic assets, answering Google Play Console policy questionnaires (Data Safety, content ratings), and configuring testing tracks. Google LLC independently reviews and controls all Play Store approval decisions; we provide technical preparation and guidance.",
  },
  {
    q: "What technologies and architecture do you use?",
    a: "For mobile, we use Kotlin, Android Studio, ADB, and React Native. For web and cloud platforms, we engineer with Next.js, React.js, TypeScript, and Tailwind CSS. For backend and data persistence, we integrate Firebase, cloud databases, RESTful APIs, and local SQLite/Room storage.",
  },
  {
    q: "Can you maintain, update, or fix bugs in an existing app?",
    a: "Yes. We offer maintenance services including target API level updates to maintain Play Store policy compliance, bug resolution, crash diagnostics, performance tuning, and library/dependency upgrades.",
  },
  {
    q: "How do project scoping, milestones, and communication work?",
    a: "We work directly with you — there are no account managers or ticket queues. We begin with a discovery phase to define functional requirements, establish clear milestone deliverables, and provide regular progress updates from initial build to final delivery.",
  },
  {
    q: "How do I get started or discuss a project inquiry?",
    a: "Submit an inquiry through the contact form below or on our dedicated contact page with your requirements, target platforms, and timeline. Inquiries are reviewed directly by the developer within 24–48 business hours.",
  },
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="border-b"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "var(--bg-deep)",
      }}
    >
      <div className="mx-auto max-w-[60rem] px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Questions &amp; Clarity
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl" style={{ color: "var(--fg)" }}>
              Frequently asked questions
            </h2>
          </div>
          <Link href="/contact" className="font-mono text-xs underline underline-offset-4 hover:opacity-80" style={{ color: "var(--accent)" }}>
            Ask a direct question →
          </Link>
        </div>

        <div className="reveal mt-10 divide-y border-y" style={{ borderColor: "var(--line)" }}>
          {faqs.map((faq) => (
            <details key={faq.q} className="faq-item py-5">
              <summary
                className="flex items-center justify-between gap-6 font-serif text-base sm:text-lg font-medium"
                style={{ color: "var(--fg)" }}
              >
                <span>{faq.q}</span>
                <span className="faq-icon font-mono text-xl shrink-0" style={{ color: "var(--accent)" }}>
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[46rem] text-sm leading-[1.7]" style={{ color: "var(--fg-soft)" }}>
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
