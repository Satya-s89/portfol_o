import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { EditorialPlate } from "@/components/EditorialPlate";
import { InternshipArchiveTable } from "@/components/InternshipArchiveTable";
import { PROFILE } from "@/data/profile";
import { INTERNSHIP_FEATURED_PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: `HackBoats Internship Projects — ${PROFILE.fullName}`,
  description:
    "23 projects built across 10 months as an SPE Student & Frontend / MERN Stack Development Intern at HackBoats (March–December 2026).",
};

export default function InternshipPage() {
  return (
    <div>
      {/* INTERNSHIP COVER HEADER */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1380px] px-5 pt-10 pb-16 sm:px-8 lg:px-12 lg:pt-14 lg:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-ink transition-opacity hover:opacity-65"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Personal Portfolio
            </Link>
            <span>
              {PROFILE.experience.program} · {PROFILE.experience.period}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                Internship Dossier — {PROFILE.experience.company}
              </p>
              <h1 className="mt-3 font-serif text-[clamp(3rem,7.2vw,6.75rem)] leading-[0.94] tracking-[-0.03em] text-ink">
                23 Projects at{" "}
                <span className="italic">HackBoats.</span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {PROFILE.experience.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={PROFILE.experience.orgUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
                >
                  HackBoats-LMS
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#internship-ledger"
                  className="inline-flex items-center gap-2 border border-rule-strong px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
                >
                  All Repos
                </a>
              </div>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-1 divide-y divide-rule border border-rule-strong bg-paper-alt/55 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="px-5 py-4">
              <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                Role
              </dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-ink">
                Frontend &amp; MERN Intern
              </dd>
            </div>
            <div className="px-5 py-4">
              <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                Duration
              </dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-ink">
                10 Months (Mar–Dec 2026)
              </dd>
            </div>
            <div className="px-5 py-4">
              <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                Program
              </dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-ink">
                SPE Student
              </dd>
            </div>
            <div className="px-5 py-4">
              <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                Total Output
              </dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-ink">
                23 Projects Shipped
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* FEATURED INTERNSHIP CASE STUDIES */}
      <section id="featured" className="border-b border-rule">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col justify-between gap-4 border-b border-rule-strong pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                01 / Featured
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Key Builds
              </h2>
            </div>
          </div>

          <div className="divide-y divide-rule">
            {INTERNSHIP_FEATURED_PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20"
                >
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
                      <span>
                        {project.index} / {project.category}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-5 font-serif text-4xl leading-none tracking-tight text-ink sm:text-5xl">
                      <Link
                        href={`/works/${project.slug}`}
                        className="transition-opacity hover:opacity-70"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 font-mono text-xs tracking-[0.06em] text-ink-muted">
                      {project.subtitle}
                    </p>

                    <p className="mt-5 text-base leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-rule-strong px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-ink uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/works/${project.slug}`}
                        className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
                      >
                        Case Study
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-ink uppercase underline underline-offset-4 hover:opacity-65"
                      >
                        Source Code
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Link href={`/works/${project.slug}`} className="block">
                      <EditorialPlate
                        variant={project.plate}
                        caption={project.plateCaption}
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FULL HACKBOATS-LMS REPOSITORY LEDGER */}
      <section id="internship-ledger" className="bg-paper-alt/40">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-rule-strong pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                02 / Complete Internship Ledger
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                HackBoats-LMS Repositories
              </h2>
            </div>
            <Link
              href="/#works"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-ink uppercase underline underline-offset-4 hover:opacity-65"
            >
              Return to Personal Works
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <InternshipArchiveTable />
        </div>
      </section>
    </div>
  );
}
