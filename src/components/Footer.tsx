"use client";

import Link from "next/link";
import FooterWordmark from "./FooterWordmark";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="section-beam relative z-[2] overflow-hidden border-t"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "var(--bg-deep)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <FooterWordmark />

      <div className="relative mx-auto max-w-[76rem] px-4 pb-10 pt-8 sm:px-6 md:px-10 md:pt-10">
        <div
          className="grid gap-10 border-b pb-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="max-w-sm">
            <Link
              href="/"
              className="logo-mark font-serif text-2xl font-medium"
              style={{ color: "var(--fg)" }}
            >
              RN <span className="accent-highlight italic">Developer</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--fg-soft)" }}>
              Independent software engineering studio (<strong>RN SOFTWARE DEVELOPER</strong>) building dependable
              Android apps, casual mobile games, and custom web software.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
              >
                Start a project
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/portfolio"
                className="btn-secondary inline-flex items-center rounded-full px-4 py-2.5 text-sm"
              >
                View work
              </Link>
            </div>
          </div>

          <div>
            <p
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm" style={{ color: "var(--fg-soft)" }}>
              <li>
                <Link href="/" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="nav-link transition-colors hover:text-[var(--fg)]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Capabilities &amp; Legal
            </p>
            <ul className="mt-4 space-y-2.5 text-sm" style={{ color: "var(--fg-soft)" }}>
              <li>
                <Link href="/services#android-app-development" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Android Development
                </Link>
              </li>
              <li>
                <Link href="/services#game-development" className="nav-link transition-colors hover:text-[var(--fg)]">
                  2D Android Games
                </Link>
              </li>
              <li>
                <Link href="/services#play-store-support" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Play Console Guidance
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="nav-link transition-colors hover:text-[var(--fg)]">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-center justify-between gap-4 text-xs sm:flex-row"
          style={{ color: "var(--fg-soft)" }}
        >
          <p>© {new Date().getFullYear()} RN SOFTWARE DEVELOPER (RN Developer). All rights reserved.</p>
          <button
            id="toTopInline"
            type="button"
            onClick={scrollToTop}
            className="font-mono transition-colors hover:text-[var(--accent)] cursor-pointer"
            style={{ color: "var(--fg-soft)" }}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
