import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getAllNotes } from "@/lib/mdx";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Engineering Notes — ${PROFILE.fullName}`,
  description:
    "Technical notes and architectural essays by Kaki Hari Satya Srikanth.",
};

export default function NotesIndexPage() {
  const notes = getAllNotes();

  return (
    <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex items-center justify-between border-b border-rule pb-5 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
        <Link
          href="/"
          className="inline-flex min-h-11 md:min-h-0 items-center gap-2 text-ink transition-opacity hover:opacity-65"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
        <span>FIELD NOTES &amp; ESSAYS ({notes.length})</span>
      </div>

      <header className="mt-10 border-b border-rule-strong pb-10">
        <h1 className="font-serif text-[clamp(3rem,7vw,6.25rem)] leading-[0.95] tracking-[-0.03em] text-ink">
          Engineering <span className="italic">Journal</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
          Notes on building local computer vision pipelines, low-latency SIP
          voice agents, and reliable full-stack applications—stored directly as
          MDX files in this repository.
        </p>
      </header>

      <div className="divide-y divide-rule border-b border-rule">
        {notes.map((note) => (
          <article
            key={note.slug}
            className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:items-baseline"
          >
            <div className="font-mono text-xs text-ink-subtle md:col-span-2">
              {note.index} · {note.date}
            </div>
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                {note.category} · {note.readingTime}
              </p>
              <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                <Link
                  href={`/notes/${note.slug}`}
                  className="transition-opacity hover:opacity-65"
                >
                  {note.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {note.excerpt}
              </p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <Link
                href={`/notes/${note.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-ink uppercase underline underline-offset-4 hover:opacity-65"
              >
                Read Essay
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
