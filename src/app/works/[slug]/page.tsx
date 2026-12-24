import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { EditorialPlate } from "@/components/EditorialPlate";
import {
  ALL_FEATURED_PROJECTS,
  INTERNSHIP_FEATURED_PROJECTS,
  PERSONAL_FEATURED_PROJECTS,
  getFeaturedProject,
} from "@/data/projects";
import { PROFILE } from "@/data/profile";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getFeaturedProject(slug);
  if (!project) return { title: "Work Not Found" };

  return {
    title: `${project.title} — ${PROFILE.fullName}`,
    description: project.summary,
  };
}

export default async function WorkCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getFeaturedProject(slug);
  if (!project) {
    notFound();
  }

  const isInternship = project.source === "HackBoats";
  const siblingList = isInternship
    ? INTERNSHIP_FEATURED_PROJECTS
    : PERSONAL_FEATURED_PROJECTS;
  const currentIdx = siblingList.findIndex((p) => p.slug === slug);
  const nextProject = siblingList[(currentIdx + 1) % siblingList.length];

  const backHref = isInternship ? "/internship#featured" : "/#works";
  const backLabel = isInternship
    ? "Back to HackBoats Internship"
    : "Back to Personal Works";

  return (
    <article className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
        <Link
          href={backHref}
          className="inline-flex min-h-11 md:min-h-0 items-center gap-2 text-ink transition-opacity hover:opacity-65"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {backLabel}
        </Link>
        <span>
          {project.source} CASE STUDY {project.index} — {project.category} (
          {project.year})
        </span>
      </div>

      <header className="mt-10 grid grid-cols-1 gap-8 border-b border-rule-strong pb-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 className="font-serif text-[clamp(3rem,6.8vw,6.25rem)] leading-[0.95] tracking-[-0.03em] text-ink">
            {project.title}
          </h1>
          <p className="mt-4 font-serif text-2xl italic text-ink-muted sm:text-3xl">
            {project.subtitle}
          </p>
        </div>

        <div className="flex flex-col justify-end lg:col-span-4">
          <p className="text-sm leading-relaxed text-ink-muted">
            {project.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
            >
              View Repository
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <div className="mt-10">
        <EditorialPlate
          variant={project.plate}
          caption={project.plateCaption}
        />
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 border-b border-rule pb-16 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <section>
            <p className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
              01 / Context &amp; Intent
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink">
              Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {project.overview}
            </p>
          </section>

          <section className="border-t border-rule pt-8">
            <p className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
              02 / Technical Design
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink">
              Architecture
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {project.architecture}
            </p>
          </section>
        </div>

        <aside className="space-y-8 lg:col-span-5">
          <div className="border border-rule-strong bg-paper-alt/50 p-6">
            <p className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
              Key Capabilities
            </p>
            <ul className="mt-4 space-y-3 border-t border-rule pt-4">
              {project.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-ink"
                >
                  <span className="font-mono text-[11px] text-ink-subtle">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-rule-strong p-6">
            <p className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
              Technology Stack
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-rule-strong px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-ink uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
          Next {isInternship ? "Internship" : "Personal"} Case Study
        </span>
        <Link
          href={`/works/${nextProject.slug}`}
          className="group inline-flex items-center gap-3 font-serif text-3xl tracking-tight text-ink transition-opacity hover:opacity-70 sm:text-4xl"
        >
          <span>
            {nextProject.index} / {nextProject.title}
          </span>
          <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
