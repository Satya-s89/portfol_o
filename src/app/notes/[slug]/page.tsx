import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import { getAllNotes, getNoteBySlug } from "@/lib/mdx";
import { getFeaturedProject } from "@/data/projects";
import { PROFILE } from "@/data/profile";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return { title: "Note Not Found" };

  return {
    title: `${note.title} — ${PROFILE.fullName}`,
    description: note.excerpt,
  };
}

export default async function NoteDetailPage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) {
    notFound();
  }

  const related = note.relatedProject
    ? getFeaturedProject(note.relatedProject)
    : undefined;

  return (
    <article className="mx-auto max-w-[1040px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
        <Link
          href="/notes"
          className="inline-flex min-h-11 md:min-h-0 items-center gap-2 text-ink transition-opacity hover:opacity-65"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Field Notes
        </Link>
        <span>
          {note.index} / {note.category} · {note.readingTime}
        </span>
      </div>

      <header className="mt-10 border-b border-rule-strong pb-10">
        <p className="font-mono text-xs tracking-[0.14em] text-ink-subtle uppercase">
          Published {note.date} — {PROFILE.fullName}
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.025em] text-ink">
          {note.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
          {note.excerpt}
        </p>
      </header>

      <div className="editorial-prose mt-10 border-b border-rule pb-14">
        <MDXRemote source={note.content} />
      </div>

      {related && (
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-rule-strong bg-paper-alt/60 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Related Case Study
            </p>
            <p className="mt-1 font-serif text-2xl text-ink">
              {related.title} — {related.subtitle}
            </p>
          </div>
          <Link
            href={`/works/${related.slug}`}
            className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
          >
            Inspect Work
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </article>
  );
}
