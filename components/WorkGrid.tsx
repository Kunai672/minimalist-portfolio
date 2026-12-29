"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { ProjectTile } from "./ProjectCard";

const ease = "ease-[cubic-bezier(0.23,1,0.32,1)]";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const kinds = ["All", ...Array.from(new Set(projects.map((p) => p.kind)))];
  const [kind, setKind] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const list = kind === "All" ? projects : projects.filter((p) => p.kind === kind);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filters" className="flex flex-wrap gap-2">
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={k === kind}
              onClick={() => setKind(k)}
              className={`h-10 cursor-pointer rounded-full px-5 text-sm transition-colors duration-200 ${ease} ${
                k === kind
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground hover:bg-border"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label="Grid / List"
          className="bg-surface relative grid h-10 grid-cols-2 rounded-full p-1"
        >
          <span
            aria-hidden="true"
            className={`bg-accent absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full transition-transform duration-300 ${ease}`}
            style={{ transform: view === "grid" ? "none" : "translateX(100%)" }}
          />
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`relative z-10 cursor-pointer rounded-full px-5 text-sm capitalize transition-colors delay-100 duration-200 ${
                view === v ? "text-accent-foreground" : "text-foreground"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {list.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 80}>
              <ProjectTile project={project} />
            </Reveal>
          ))}
        </div>
      ) : (
        <ul className="border-border mt-12 border-t md:mt-16">
          {list.map((project) => (
            <li key={project.slug} className="border-border border-b">
              <Link
                href={`/work/${project.slug}`}
                className="group grid grid-cols-1 gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="text-foreground-soft text-[14px] md:col-span-2">
                  {project.year}
                </span>
                <h2 className="text-foreground group-hover:text-foreground-muted text-2xl tracking-tight transition-colors md:col-span-5 md:text-3xl">
                  {project.client}
                </h2>
                <span className="text-foreground-muted text-[15px] md:col-span-5">
                  {project.category}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
