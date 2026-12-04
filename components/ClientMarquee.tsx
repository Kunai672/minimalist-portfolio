import { portfolioData } from "@/data/portfolio";

export function ClientMarquee() {
  const { clients } = portfolioData;

  return (
    <div className="relative overflow-hidden py-10">
      <div
        aria-hidden="true"
        className="from-background pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r to-transparent md:w-32"
      />
      <div
        aria-hidden="true"
        className="from-background pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l to-transparent md:w-32"
      />
      <div
        className="animate-marquee flex w-max whitespace-nowrap will-change-transform"
        style={{ animationDuration: "120s" }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {clients.map((name) => (
              <div key={name} className="flex items-center px-8 md:px-12">
                <div className="flex h-10 w-32 items-center justify-center md:h-12 md:w-40">
                  <span className="text-foreground text-center text-[17px] leading-none font-semibold tracking-[-0.03em] opacity-60 transition-opacity duration-200 select-none hover:opacity-100">
                    {name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
