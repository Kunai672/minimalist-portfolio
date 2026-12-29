"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { formatDate } from "@/lib/format";

interface Post {
  slug: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
}

export function JournalList({ posts }: { posts: Post[] }) {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <div>
      <div role="group" aria-label="Filters" className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-sm">
        {cats.map((c, i) => (
          <span key={c} className="contents">
            {i > 0 && (
              <span aria-hidden="true" className="text-foreground-soft">
                /
              </span>
            )}
            <button
              type="button"
              aria-pressed={c === cat}
              onClick={() => setCat(c)}
              className={`cursor-pointer transition-colors duration-200 ${
                c === cat ? "text-foreground" : "text-foreground-soft hover:text-foreground-muted"
              }`}
            >
              {c}
            </button>
          </span>
        ))}
      </div>
      <ul className="mt-12 grid grid-cols-1 gap-x-5 gap-y-14 md:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <Reveal>
              <Link href={`/journal/${p.slug}`} className="group block">
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.015]">
                  <div
                    aria-hidden="true"
                    className="relative isolate flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-3xl bg-forest-deep text-beige"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_20%_10%,rgba(208,140,69,0.4),transparent),radial-gradient(60%_80%_at_85%_90%,rgba(239,228,206,0.18),transparent)]" />
                    <span className="font-display relative px-8 text-center text-[clamp(28px,3vw,46px)] leading-[0.95] tracking-tight text-balance">
                      {p.title}
                    </span>
                  </div>
                </div>
                <p className="text-foreground-soft mt-5 flex flex-wrap gap-x-2 text-sm">
                  <span>{p.category}</span>
                  <span aria-hidden="true">-</span>
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  <span aria-hidden="true">-</span>
                  <span>{p.readTime} read</span>
                </p>
                <h2 className="text-foreground group-hover:text-foreground-muted mt-3 text-2xl leading-tight tracking-tight text-balance transition-colors duration-200">
                  {p.title}
                </h2>
                <p className="text-foreground-muted mt-3 text-base leading-relaxed">{p.excerpt}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
