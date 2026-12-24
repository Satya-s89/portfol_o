"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  PERSONAL_ARCHIVE_PROJECTS,
  type ProjectCategory,
} from "@/data/projects";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack",
  "AI & Vision",
  "Tooling",
];

export function WorksArchiveTable() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");

  const filtered =
    activeFilter === "All"
      ? PERSONAL_ARCHIVE_PROJECTS
      : PERSONAL_ARCHIVE_PROJECTS.filter((item) => item.category === activeFilter);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
          Additional Personal Repositories ({filtered.length})
        </p>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter personal archive">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"

                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`border min-h-11 md:min-h-0 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${active
                  ? "border-ink bg-ink text-paper"
                  : "border-rule-strong bg-transparent text-ink-muted hover:border-ink hover:text-ink"
                  }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-b border-rule-strong divide-y divide-rule">
        {filtered.map((project, idx) => (
          <div
            key={project.name}
            className="grid grid-cols-1 items-baseline gap-3 py-5 transition-colors hover:bg-paper-alt/60 md:grid-cols-12 md:px-3"
          >
            <div className="font-mono text-xs text-ink-subtle md:col-span-1">
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div className="font-serif text-2xl tracking-tight text-ink md:col-span-4">
              {project.name}
            </div>
            <div className="text-sm leading-relaxed text-ink-muted md:col-span-4">
              {project.summary}
            </div>
            <div className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase md:col-span-2">
              {project.language}
            </div>
            <div className="flex items-center gap-3 md:col-span-1 md:justify-end">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-ink uppercase hover:opacity-65"
                aria-label={`View ${project.name} on GitHub`}
              >
                Repo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
