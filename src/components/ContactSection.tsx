import Link from "next/link";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="section-beam border-b" style={{ borderColor: "var(--line)" }}>
      <div className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Project Inquiries
            </p>
            <h2
              className="reveal mt-3 max-w-lg font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-4xl"
              style={{ color: "var(--fg)" }}
            >
              Tell us what you are building
            </h2>
            <p
              className="reveal reveal-delay-1 mt-4 max-w-md text-sm sm:text-base leading-[1.7]"
              style={{ color: "var(--fg-soft)" }}
            >
              Share your target platform, core requirements, and timeline. Every inquiry goes
              directly to the developer for technical scoping and milestone feedback.
            </p>

            <dl className="reveal reveal-delay-2 mt-8 divide-y border-y" style={{ borderColor: "var(--line)" }}>
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  01 · Direct Developer Review
                </dt>
                <dd className="mt-1 text-xs sm:text-sm" style={{ color: "var(--fg-soft)" }}>
                  Reviewed directly by RN SOFTWARE DEVELOPER — never routed through sales queues.
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  02 · Typical Response Window
                </dt>
                <dd className="mt-1 text-xs sm:text-sm" style={{ color: "var(--fg-soft)" }}>
                  Expect honest technical feasibility and scope feedback within 24–48 business hours.
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  03 · Inquiry Privacy
                </dt>
                <dd className="mt-1 text-xs sm:text-sm" style={{ color: "var(--fg-soft)" }}>
                  Details stay confidential under our{" "}
                  <Link href="/privacy-policy" className="underline hover:opacity-80" style={{ color: "var(--accent)" }}>
                    Privacy Policy
                  </Link>
                  .
                </dd>
              </div>
            </dl>
          </div>

          <div className="reveal reveal-delay-1 slab-3d premium-bevel surface-elevated rounded-2xl p-6 sm:p-8 min-w-0">
            <h3 className="font-serif text-2xl font-medium" style={{ color: "var(--fg)" }}>
              Send a Project Message
            </h3>
            <p className="mt-1.5 mb-6 text-xs sm:text-sm leading-relaxed" style={{ color: "var(--fg-soft)" }}>
              Complete the required fields below to send your inquiry securely.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
