"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { DarkBanner } from "./PageParts";

export function ContactBanner() {
  const { items } = portfolioData.testimonials;
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 5000);
    return () => clearInterval(id);
  }, [items.length]);
  const short = (q: string) => q.split(/(?<=[.!?])\s+/)[0];

  return (
    <DarkBanner>
      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center px-8 text-center">
        <div className="relative w-full max-w-4xl">
          {items.map((t, idx) => (
            <div
              key={t.id}
              className={`transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                idx === 0 ? "" : "absolute inset-0"
              } ${
                idx === i ? "translate-y-0 opacity-100 blur-none" : "translate-y-3 opacity-0 blur-sm"
              }`}
            >
              <p className="font-display text-[clamp(28px,4.6vw,64px)] leading-[1.08] tracking-tight text-balance text-beige">
                « {short(t.quote)} »
              </p>
              <p className="mt-6 text-base text-beige/60 md:text-lg">
                {t.author}, {t.company}
              </p>
            </div>
          ))}
        </div>
      </div>
    </DarkBanner>
  );
}
