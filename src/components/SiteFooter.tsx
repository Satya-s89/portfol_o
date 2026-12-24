import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-ink bg-ink text-paper"
    >
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-10 border-b border-paper/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.18em] text-paper/60 uppercase">
              06 / Correspondence &amp; Availability
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Let&apos;s build something{" "}
              <span className="italic text-paper/80">enduring.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-4">
            <p className="text-sm leading-relaxed text-paper/75">
              SPE student &amp; Frontend / MERN developer — open to roles and
              collaborations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 border border-paper bg-paper px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-ink uppercase transition-colors hover:bg-transparent hover:text-paper"
              >
                Email Me
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-paper/35 px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-paper uppercase transition-colors hover:border-paper"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 font-mono text-[11px] tracking-[0.14em] text-paper/60 uppercase sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-paper/60">Subject</p>
            <p className="mt-1.5 text-paper">{PROFILE.fullName}</p>
          </div>
          <div>
            <p className="text-paper/60">Direct Mail</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-1.5 inline-block text-paper transition-opacity hover:opacity-70"
            >
              {PROFILE.email}
            </a>
          </div>
          <div>
            <p className="text-paper/60">Repositories</p>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-paper transition-opacity hover:opacity-70"
            >
              github.com/Satya-s89
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          <div className="sm:text-left lg:text-right">
            <p className="text-paper/60">Navigation</p>
            <div className="mt-1.5 flex flex-wrap gap-4 lg:justify-end">
              <Link href="/#works" className="text-paper hover:opacity-70">
                Works
              </Link>
              <Link href="/internship" className="text-paper hover:opacity-70">
                Internship
              </Link>
              <Link href="/notes" className="text-paper hover:opacity-70">
                Notes
              </Link>
              <Link href="/#about" className="text-paper hover:opacity-70">
                About
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-paper/15 pt-6 font-mono text-[10px] tracking-[0.16em] text-paper/60 uppercase sm:flex-row">
          <span>&copy; 2026 {PROFILE.fullName}</span>
          <span>Colophon — Set in Instrument Serif, Inter &amp; JetBrains Mono</span>
        </div>
      </div>
    </footer>
  );
}
