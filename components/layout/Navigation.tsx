"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TickerBar } from "@/components/layout/TickerBar";

const navLinks = [
  { href: "/platform", label: "Platform" },
  { href: "/models", label: "Models" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 80) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY.current + 5) {
        setHeaderVisible(false);
        setMobileOpen(false);
      } else if (currentScrollY < lastScrollY.current - 5) {
        setHeaderVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed top-0 z-50 w-full transition-transform duration-300 ease-in-out ${
          headerVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <header className="w-full border-b border-border bg-background-primary/95 backdrop-blur-sm">
          <div className="container-grid flex h-16 items-center justify-between md:h-20">
            <Link
              href="/"
              className="font-display text-xl text-off-white md:text-2xl"
              aria-label="806 Brokers home"
            >
              806 Brokers
            </Link>

            <nav
              className="hidden items-center gap-10 md:flex"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${pathname === link.href ? "text-off-white after:scale-x-100" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <Link
                href="/access"
                className="btn-outline hidden sm:inline-flex"
                aria-label="Request access to 806 Brokers"
              >
                Request Access
              </Link>

              <button
                type="button"
                className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                <span
                  className={`h-px w-5 bg-tan transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
                />
                <span
                  className={`h-px w-5 bg-tan transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`h-px w-5 bg-tan transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
                />
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav
              className="border-t border-border bg-background-secondary px-container-x-mobile py-6 md:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="nav-link text-base"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/access"
                  className="btn-outline mt-2 w-full text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Request Access
                </Link>
              </div>
            </nav>
          )}
        </header>

        <TickerBar />
      </div>

      <div className="h-24 md:h-28" aria-hidden="true" />
    </>
  );
}
