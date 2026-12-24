import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { EditorialPlate } from "@/components/EditorialPlate";
import { WorksArchiveTable } from "@/components/WorksArchiveTable";
import { PROFILE } from "@/data/profile";
import { PERSONAL_FEATURED_PROJECTS } from "@/data/projects";
import { getAllNotes } from "@/lib/mdx";

export default function HomePage() {
  const notes = getAllNotes();

  return (
    <div>
      {/* HERO COVER */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1380px] px-5 pt-8 pb-14 sm:px-8 lg:px-12 lg:pt-12 lg:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
            <span>{PROFILE.fullName}</span>
            <span>{PROFILE.role}</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
              {PROFILE.availability}
            </span>
          </div>

          <div className="mt-10 lg:mt-12">
            <h1 className="font-serif text-[clamp(3rem,8vw,7.75rem)] leading-[0.94] tracking-[-0.03em] text-ink">
              {PROFILE.headlineTop}
              <br />
              <span className="text-ink-muted">&amp;</span>{" "}
              <span className="italic">{PROFILE.headlineItalic}</span>{" "}
              {PROFILE.headlineBottom}
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 items-end gap-10 border-t border-rule pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {PROFILE.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#works"
                  className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
                >
                  Works
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <Link
                  href="/internship"
                  className="inline-flex items-center gap-1.5 border border-rule-strong px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
                >
                  HackBoats (23)
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.14em] text-ink-muted uppercase underline underline-offset-4 hover:text-ink"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.14em] text-ink-muted uppercase underline underline-offset-4 hover:text-ink"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <dl className="grid grid-cols-2 border-t border-l border-rule-strong bg-paper-alt/50 sm:grid-cols-3">
                {PROFILE.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-r border-b border-rule px-4 py-4"
                  >
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-ink-subtle uppercase">
                      {stat.label}
                    </dt>
                    <dd className="mt-1.5 font-mono text-xs font-medium text-ink sm:text-sm">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / EXPERIENCE — HACKBOATS INTERNSHIP */}
      <section id="experience" className="border-b border-rule bg-paper-alt/40">
        <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                01 / Experience · {PROFILE.experience.period}
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                {PROFILE.experience.company}
              </h2>
              <p className="mt-1 font-mono text-xs tracking-[0.08em] text-ink-muted uppercase">
                {PROFILE.experience.role}
              </p>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-rule lg:pl-10">
              <p className="text-base leading-relaxed text-ink-muted">
                {PROFILE.experience.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href="/internship"
                  className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
                >
                  View 23 Internship Projects
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={PROFILE.experience.orgUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-ink uppercase underline underline-offset-4 hover:opacity-65"
                >
                  HackBoats-LMS GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / PERSONAL SELECTED WORKS */}
      <section id="works" className="border-b border-rule">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-rule-strong pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                02 / Personal Works
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Selected Projects
              </h2>
            </div>
            <Link
              href="/internship"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-ink-muted uppercase underline underline-offset-4 hover:text-ink"
            >
              Internship Works (23)
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-rule">
            {PERSONAL_FEATURED_PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16"
                >
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-rule pb-2.5 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
                      <span>
                        {project.index} / {project.category}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-4 font-serif text-4xl leading-none tracking-tight text-ink sm:text-5xl">
                      <Link
                        href={`/works/${project.slug}`}
                        className="transition-opacity hover:opacity-70"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-rule-strong px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-ink uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/works/${project.slug}`}
                        className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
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
                        Code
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

      {/* 03 / PERSONAL ARCHIVE INDEX */}
      <section id="index" className="border-b border-rule bg-paper-alt/40">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-rule-strong pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                03 / Archive
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                More Repositories
              </h2>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-ink uppercase underline underline-offset-4 hover:opacity-65"
            >
              100+ repos in personal GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <WorksArchiveTable />
        </div>
      </section>

      {/* 04 / FIELD NOTES (MDX) */}
      <section id="notes" className="border-b border-rule">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-rule-strong pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                04 / Notes
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Engineering Journal
              </h2>
            </div>
            <Link
              href="/notes"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-ink uppercase underline underline-offset-4 hover:opacity-65"
            >
              All notes
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-rule border-b border-rule lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {notes.map((note) => (
              <article
                key={note.slug}
                className="flex flex-col justify-between py-7 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                    <span>
                      {note.index} / {note.category}
                    </span>
                    <span>{note.readingTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl leading-[1.12] tracking-tight text-ink">
                    <Link
                      href={`/notes/${note.slug}`}
                      className="transition-opacity hover:opacity-65"
                    >
                      {note.title}
                    </Link>
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-rule pt-4 font-mono text-[10px] tracking-[0.14em] uppercase">
                  <span className="text-ink-subtle">{note.date}</span>
                  <Link
                    href={`/notes/${note.slug}`}
                    className="inline-flex items-center gap-1 text-ink hover:opacity-65"
                  >
                    Read
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / ABOUT & CAPABILITIES */}
      <section id="about">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 items-end gap-8 border-b border-rule-strong pb-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                05 / About
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-[1.04] tracking-tight text-ink sm:text-5xl">
                SPE student,{" "}
                <span className="italic">systems builder.</span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <blockquote className="border-l border-ink pl-5 font-serif text-2xl italic text-ink">
                &ldquo;{PROFILE.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex flex-wrap gap-6 border-t border-rule pt-5">
                {PROFILE.highlights.map((item) => (
                  <div key={item.label} className="flex items-baseline gap-2.5">
                    <span className="font-serif text-3xl tracking-tight text-ink">
                      {item.value}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
            {PROFILE.capabilities.map((cap) => (
              <div
                key={cap.index}
                className="py-6 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <p className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                  {cap.index} / {cap.discipline}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {cap.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="border border-rule-strong px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-ink uppercase"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
