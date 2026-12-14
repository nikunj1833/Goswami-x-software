"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const [navIndicator, setNavIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, authError, clearAuthError, openAuth, signOut } = useAuth();

  const getAvatarInitial = useCallback((): string => {
    const rawName = user?.displayName || user?.name;
    if (rawName && typeof rawName === "string") {
      const cleanName = rawName.trim();
      if (cleanName.length > 0) {
        const firstName = cleanName.split(/\s+/)[0];
        if (firstName && firstName.length > 0) {
          return firstName.charAt(0).toUpperCase();
        }
      }
    }

    const email = user?.email;
    if (email && typeof email === "string") {
      const cleanEmail = email.trim();
      if (cleanEmail.length > 0) {
        return cleanEmail.charAt(0).toUpperCase();
      }
    }

    return "U";
  }, [user?.displayName, user?.name, user?.email]);

  useEffect(() => {
    if (!isDropdownOpen && !isMobileMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        isDropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen, isMobileMenuOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    function setHeaderHeight() {
      if (header) {
        document.documentElement.style.setProperty(
          "--header-h",
          `${Math.ceil(header.getBoundingClientRect().height)}px`
        );
      }
    }

    setHeaderHeight();
    window.addEventListener("resize", setHeaderHeight);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setHeaderHeight);
    }

    return () => {
      window.removeEventListener("resize", setHeaderHeight);
    };
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const listEl = navListRef.current;
      if (!listEl) return;
      const activeEl = listEl.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!activeEl) {
        setNavIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev));
        return;
      }
      const listRect = listEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      setNavIndicator({
        left: activeRect.left - listRect.left - listEl.clientLeft,
        width: activeRect.width,
        ready: true,
      });
    };

    const rafId = requestAnimationFrame(updateIndicator);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateIndicator);
    }
    window.addEventListener("resize", updateIndicator);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [pathname]);

  const userEmail = user?.email;
  const userName = user?.name || user?.displayName || userEmail || "User";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-30 border-b backdrop-blur-md"
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        borderColor: "var(--line)",
        backgroundColor: "color-mix(in srgb, var(--bg) 92%, transparent)",
      }}
    >
      <nav
        aria-label="Main Navigation"
        className="mx-auto flex max-w-[76rem] items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-6 md:px-10"
      >
        <Link
          href="/"
          className="logo-mark font-serif text-[1.1rem] sm:text-xl md:text-2xl font-medium shrink-0"
          style={{ color: "var(--fg)" }}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          RN <span className="accent-highlight italic">Developer</span>
        </Link>

        {/* Precision Segmented Navigation Dock with Gliding Pill */}
        <ul
          ref={navListRef}
          className="relative hidden items-center gap-1 rounded-full border p-1 text-[13px] md:flex"
          style={{
            borderColor: "var(--line)",
            backgroundColor: "var(--bg-soft)",
          }}
        >
          {navIndicator.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full"
              style={{
                width: `${navIndicator.width}px`,
                transform: `translateX(${navIndicator.left}px)`,
                backgroundColor: "var(--surface)",
                boxShadow: "inset 0 0 0 1px var(--line-strong)",
                transition:
                  "transform 0.48s cubic-bezier(0.16, 1, 0.3, 1), width 0.48s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          )}
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href} className="relative z-[1]">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="block rounded-full px-3.5 py-1.5 transition-colors duration-300 ease-out hover:text-[var(--fg)]"
                  style={{
                    backgroundColor: !navIndicator.ready && active ? "var(--surface)" : "transparent",
                    color: active ? "var(--accent)" : "var(--fg-soft)",
                    fontWeight: active ? 600 : 400,
                    boxShadow:
                      !navIndicator.ready && active ? "inset 0 0 0 1px var(--line-strong)" : "none",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {user ? (
            <div ref={dropdownRef} className="relative">
              <button
                id="authAvatarBtn"
                type="button"
                className="relative flex h-9 w-9 items-center justify-center rounded-full font-serif font-semibold text-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer overflow-hidden"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "#08090A",
                  border: "1px solid var(--line-strong)",
                }}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-label={`User profile for ${userName}`}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
                title={`${userName} · click to view profile`}
              >
                {user?.photoURL ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.photoURL}
                    alt={userName}
                    className="h-full w-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>{getAvatarInitial()}</span>
                )}
              </button>

              {isDropdownOpen && (
                <div
                  id="profileDropdown"
                  role="menu"
                  aria-label="User Profile Menu"
                  className="absolute right-0 mt-3 w-72 sm:w-80 rounded-xl border p-4 shadow-2xl z-50"
                  style={{
                    backgroundColor: "var(--bg-soft)",
                    borderColor: "var(--line-strong)",
                    boxShadow: "0 20px 50px -15px rgba(0,0,0,0.65)",
                  }}
                >
                  <div
                    className="flex items-center gap-3.5 pb-3.5 border-b"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif font-semibold text-base overflow-hidden"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "#08090A",
                        border: "1px solid var(--line-strong)",
                      }}
                    >
                      {user?.photoURL ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={user.photoURL}
                          alt={userName}
                          className="h-full w-full object-cover rounded-full"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span>{getAvatarInitial()}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        id="profileDropdownName"
                        className="font-medium text-sm truncate"
                        style={{ color: "var(--fg)" }}
                      >
                        {userName}
                      </p>
                      {userEmail && (
                        <p
                          id="profileDropdownEmail"
                          className="text-xs break-all leading-relaxed font-mono mt-0.5"
                          style={{ color: "var(--fg-soft)" }}
                        >
                          {userEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      id="dropdownLogoutBtn"
                      type="button"
                      className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer hover:border-[var(--accent)]"
                      style={{
                        color: "var(--fg)",
                        border: "1px solid var(--line-strong)",
                        backgroundColor: "var(--surface)",
                      }}
                      onClick={() => {
                        setIsDropdownOpen(false);
                        signOut();
                      }}
                    >
                      <svg
                        className="h-4 w-4 opacity-80"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              id="authBtn"
              type="button"
              className="auth-btn inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-xs font-medium sm:px-3.5 sm:text-[13px] cursor-pointer"
              style={{
                borderColor: "var(--line-strong)",
                backgroundColor: "var(--bg-soft)",
                color: "var(--fg)",
              }}
              onClick={() => openAuth("signin")}
              aria-label="Sign in"
            >
              Sign in
            </button>
          )}

          <ThemeToggle />

          <Link
            href="/contact"
            className="btn-primary hidden rounded-full px-4 py-1.5 text-[13px] lg:inline-flex items-center"
          >
            Start project
          </Link>

          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border md:hidden transition-colors cursor-pointer"
            style={{
              borderColor: isMobileMenuOpen ? "var(--accent)" : "var(--line-strong)",
              color: isMobileMenuOpen ? "var(--accent)" : "var(--fg)",
              backgroundColor: "var(--bg-soft)",
            }}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="mobile-drawer-enter border-b px-4 py-4 md:hidden"
          style={{
            borderColor: "var(--line)",
            backgroundColor: "var(--bg-soft)",
          }}
        >
          <ul className="flex flex-col gap-1 text-sm">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between rounded-lg px-3.5 py-2.5 font-medium transition-colors"
                    style={{
                      color: active ? "var(--accent)" : "var(--fg)",
                      backgroundColor: active ? "rgba(var(--accent-rgb), 0.08)" : "transparent",
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/contact"
                className="btn-primary inline-flex w-full items-center justify-center rounded-full py-2.5 text-center text-sm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Start a project
              </Link>
            </li>
          </ul>
        </div>
      )}

      {authError && (
        <div
          role="alert"
          className="mx-auto my-2 flex max-w-[76rem] items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-xs sm:text-sm shadow-md"
          style={{
            borderColor: "rgba(239, 68, 68, 0.4)",
            backgroundColor: "var(--surface)",
            color: "var(--fg)",
          }}
        >
          <div className="flex items-center gap-2 truncate">
            <span className="font-mono text-xs uppercase px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 shrink-0">
              Auth
            </span>
            <span className="truncate">{authError}</span>
          </div>
          <button
            type="button"
            onClick={clearAuthError}
            className="shrink-0 rounded-full p-1 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Dismiss auth notice"
          >
            ✕
          </button>
        </div>
      )}

      {/* Architectural scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left"
        style={{
          backgroundColor: "var(--accent)",
          transform: "scaleX(var(--scroll-progress, 0))",
          opacity: 0.75,
        }}
      />
    </header>
  );
}
