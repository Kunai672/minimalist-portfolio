"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  return (
    <div className="space-y-12">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = cat === selected;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--pill-bg)] text-[var(--pill-fg)]"
                  : "border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group block space-y-5"
          >
            <div className="aspect-[16/11] w-full overflow-hidden rounded-[10px] border border-[var(--border)]">
              <ProjectArtwork
                project={project}
                showLabels={false}
                className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
                  {project.title}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--fg)]">
                  <span>Case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
