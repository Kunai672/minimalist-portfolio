import { portfolioData } from "@/data/portfolio";

export function CapabilitiesMarquee() {
  const items = portfolioData.capabilitiesMarquee;

  return (
    <section
      id="capabilities"
      aria-label="Core capabilities and stack"
      className="border-y border-[var(--border)] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 mb-7">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          Core capabilities &amp; stack
        </p>
      </div>

      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {items.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center whitespace-nowrap text-lg font-medium tracking-tight text-[var(--fg)]/75 sm:text-xl"
                >
                  {item}
                  <span
                    aria-hidden="true"
                    className="mx-6 h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]/50 sm:mx-8"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
