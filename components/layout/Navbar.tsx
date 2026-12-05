"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";

/**
 * Site header shared by every page.
 * `open` tracks the mobile menu. It closes after a route change
 * so the menu does not stay open on the next page.
 * The active tab is the link whose href matches the current path.
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080d]/80 backdrop-blur-xl">
      <Container className="flex h-[4.5rem] items-center gap-6">
        <Logo />

        <nav
          aria-label="Main"
          className="nav-desktop ml-auto min-w-0"
        >
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "whitespace-nowrap text-sm font-medium transition-colors hover:text-white",
                      active ? "text-white" : "text-white/60",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href="/contact-us"
          className="nav-desktop ml-4 shrink-0 rounded-full bg-[#0077ee] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0066d6]"
        >
          Get a Free Assessment
        </Link>

        <button
          type="button"
          className="nav-toggle ml-auto h-10 w-10 shrink-0 items-center justify-center rounded-md text-ink"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((current) => !current)}
        >
          <MenuIcon open={open} />
        </button>
      </Container>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="nav-mobile-panel border-t border-white/10 bg-[#07080d]"
        >
          <Container className="py-3">
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block border-l-2 py-3 pl-3 text-sm font-medium",
                        active ? "border-white text-white" : "border-transparent text-white/70",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/contact-us"
              className="mt-2 inline-flex rounded-full bg-[#0077ee] px-4 py-2 text-sm font-medium text-white"
            >
              Get a Free Assessment
            </Link>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
        <path
          d="M6 6l12 12M18 6L6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
