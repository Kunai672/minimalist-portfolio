"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { Arrow } from "./Arrow";

const ease = "ease-[cubic-bezier(0.23,1,0.32,1)]";

export function TestimonialsSection({ active = true }: { active?: boolean }) {
  const { testimonials, cta } = portfolioData;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.items.length;

  useEffect(() => {
    if (!active || paused) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % count), 7000);
    return () => window.clearTimeout(t);
  }, [active, paused, index, count]);

  const current = testimonials.items[index];

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 text-left md:grid-cols-12 md:gap-x-12 md:gap-y-10"
    >
      <p className="text-foreground font-display text-3xl leading-snug tracking-tight text-balance md:col-span-5 md:row-start-1 md:text-4xl">
        {testimonials.heading}
      </p>
      <div className="md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1 md:pt-3">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
          {testimonials.items.map((item, i) => {
            const on = i === index;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Show testimonial ${i + 1} - ${item.company}`}
                onClick={() => setIndex(i)}
                className="group flex cursor-pointer flex-col items-start gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                <span
                  className={`text-foreground flex h-7 items-center text-[15px] font-semibold tracking-[-0.03em] transition-opacity duration-200 ${ease} md:h-8 ${
                    on ? "opacity-100" : "opacity-30 group-hover:opacity-60"
                  }`}
                >
                  {item.label}
                </span>
                <span className="bg-foreground/10 relative block h-px w-full overflow-hidden">
                  {on && (
                    <span
                      key={`${item.id}-${active}`}
                      className="bg-foreground absolute inset-0 origin-left"
                      style={{
                        transform: "scaleX(0)",
                        animation: active
                          ? "progress-line 7s linear forwards"
                          : "none",
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <figure key={current.id} className="mt-10 grid md:mt-12">
          <blockquote className="text-foreground animate-hero-rise text-xl leading-snug tracking-tight text-pretty md:text-2xl">
            « {current.quote} »
          </blockquote>
          <figcaption className="animate-hero-rise mt-6 flex flex-col gap-0.5">
            <span className="text-foreground text-[14px]">{current.author}</span>
            <span className="text-foreground-muted text-[14px]">
              {current.company}
            </span>
          </figcaption>
        </figure>
      </div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5 md:row-start-2 md:self-start">
        <Link
          href="/contact"
          className={`group bg-foreground text-background inline-flex h-12 items-center gap-2 rounded-full px-6 text-[14px] transition-[transform,opacity] duration-150 ${ease} hover:opacity-85 active:scale-[0.97]`}
        >
          {cta.buttonLabel}
          <Arrow />
        </Link>
        <Link
          href="/work"
          className="group text-foreground inline-flex items-center gap-1.5 text-[16px] underline-offset-4 hover:underline"
        >
          View selected work
          <Arrow />
        </Link>
        <Link
          href="/testimonials"
          className="group text-foreground inline-flex items-center gap-1.5 text-[16px] underline-offset-4 hover:underline"
        >
          All testimonials
          <Arrow />
        </Link>
      </div>
    </div>
  );
}
