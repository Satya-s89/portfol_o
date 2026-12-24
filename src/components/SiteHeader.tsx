"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { label: "Works", href: "/#works", matchPrefix: "" },
  { label: "Internship", href: "/internship", matchPrefix: "/internship" },
  { label: "Notes", href: "/notes", matchPrefix: "/notes" },
  { label: "About", href: "/#about", matchPrefix: "" },
  { label: "Contact", href: "/#contact", matchPrefix: "" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-serif text-2xl tracking-tight text-ink transition-opacity hover:opacity-70"
            aria-label="Kaki Hari Satya Srikanth — Home"
          >
            {PROFILE.monogram}
          </Link>
          <span className="hidden h-4 w-px bg-rule-strong sm:inline-block" />
          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase sm:inline-block">
            {PROFILE.edition}
          </span>
        </div>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.matchPrefix.length > 0 &&
              pathname.startsWith(item.matchPrefix);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${isActive
                    ? "text-ink underline underline-offset-4"
                    : "text-ink-muted hover:text-ink"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 border border-ink px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-ink uppercase transition-colors hover:bg-ink hover:text-paper"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-rule-strong min-h-11 min-w-11 text-ink md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-rule bg-paper px-5 py-5 md:hidden">
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center font-mono text-xs tracking-[0.18em] text-ink uppercase"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex w-fit items-center gap-1.5 border border-ink px-3 py-1.5 font-mono text-xs tracking-[0.14em] uppercase"
            >
              GitHub {PROFILE.githubHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
