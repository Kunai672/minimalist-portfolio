import type { Project } from "@/data/portfolio";

interface ProjectArtworkProps {
  project: Project;
  className?: string;
  showLabels?: boolean;
}

function ProjectPreview({ project }: { project: Project }) {
  switch (project.pattern) {
    case "orb":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_110%,#68706a_0%,#292f2b_44%,#141715_78%)] px-[9%] py-[8%] text-[#f4f5f0]">
          <div className="flex items-center justify-between text-[clamp(5px,0.8vw,9px)] uppercase tracking-[0.22em] text-white/60">
            <span>Kinetik</span>
            <span>Studio systems</span>
          </div>
          <div className="absolute inset-x-0 top-[24%] flex items-center justify-center gap-[5%]">
            {["w-[27%]", "w-[35%]", "w-[27%]"].map((width, index) => (
              <div
                key={`${width}-${index}`}
                className={`${width} aspect-square rounded-full border border-white/15 bg-[radial-gradient(circle_at_38%_30%,#a9ada4_0%,#505550_18%,#181b19_45%,#090a09_67%,#454a45_72%,#111312_76%)] shadow-[0_16px_30px_rgba(0,0,0,0.4)]`}
                style={{ transform: `translateY(${index === 1 ? "0" : "10%"})` }}
              />
            ))}
          </div>
          <div className="absolute inset-x-[9%] bottom-[10%] flex items-end justify-between border-t border-white/15 pt-[3%] text-[clamp(5px,0.75vw,8px)] uppercase tracking-[0.15em] text-white/55">
            <span>Sound, considered</span>
            <span>01 / 06</span>
          </div>
        </div>
      );

    case "arch":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(155deg,#dfe2dc_0%,#c5c6bc_52%,#9a9b87_100%)] text-[#252721]">
          <div className="absolute inset-x-[8%] top-[8%] flex justify-between text-[clamp(5px,0.8vw,9px)] uppercase tracking-[0.2em]">
            <span>Atelier Monolith</span>
            <span>ZH · 2025</span>
          </div>
          <div className="absolute -right-[2%] top-[14%] h-[30%] w-[30%] rounded-full bg-[#eee8d9]/70 blur-[1px]" />
          <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[linear-gradient(180deg,#8d987d,#69745e)]" />
          <div className="absolute bottom-[19%] left-[14%] right-[14%] h-[48%] rounded-t-[48%] bg-[#9f9f91] shadow-[0_12px_24px_rgba(27,31,25,0.18)]">
            <div className="absolute inset-x-[8%] bottom-0 top-[13%] rounded-t-[48%] bg-[#e4dfd2]">
              <div className="absolute inset-x-[12%] top-[23%] grid h-[61%] grid-cols-3 gap-[5%]">
                {[0, 1, 2].map((window) => (
                  <span key={window} className="bg-[#72796f]/80" />
                ))}
              </div>
              <span className="absolute bottom-0 left-1/2 h-[45%] w-[13%] -translate-x-1/2 rounded-t-full bg-[#777d73]" />
            </div>
          </div>
          <div className="absolute bottom-[10%] left-[8%] text-[clamp(6px,1vw,11px)] uppercase tracking-[0.14em] text-white/90">
            Architecture in balance
          </div>
        </div>
      );

    case "grid":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#111927] p-[8%] text-[#e8eef5]">
          <div className="flex items-center justify-between border-b border-white/10 pb-[4%] text-[clamp(5px,0.8vw,9px)]">
            <span className="font-medium tracking-[0.12em]">VERGE / OS</span>
            <span className="text-white/45">Workspace overview</span>
          </div>
          <div className="mt-[6%] grid grid-cols-[27%_1fr] gap-[6%]">
            <div className="space-y-[9%] pt-[5%]">
              {["Overview", "Projects", "Signals", "Team"].map((item, index) => (
                <div key={item} className="flex items-center gap-[8%] text-[clamp(4px,0.65vw,7px)] text-white/55">
                  <span className={`h-1 w-1 rounded-full ${index === 0 ? "bg-[#9bb4e8]" : "bg-white/20"}`} />
                  {item}
                </div>
              ))}
            </div>
            <div>
              <div className="mb-[6%] grid grid-cols-3 gap-[4%]">
                {[["64", "components"], ["2.8×", "velocity"], ["98", "coverage"]].map(([value, label]) => (
                  <div key={label} className="rounded-[3px] border border-white/10 bg-white/[0.04] p-[7%]">
                    <p className="text-[clamp(6px,1vw,11px)]">{value}</p>
                    <p className="mt-1 text-[clamp(3px,0.55vw,6px)] text-white/40">{label}</p>
                  </div>
                ))}
              </div>
              <div className="relative h-[76px] overflow-hidden rounded-[3px] border border-white/10 bg-[#172132] sm:h-[clamp(64px,7vw,104px)]">
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-3">
                  {Array.from({ length: 12 }, (_, index) => (
                    <span key={index} className="border-b border-r border-white/[0.05]" />
                  ))}
                </div>
                <svg viewBox="0 0 240 90" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                  <path d="M0 69 C24 64 34 70 52 52 S81 58 100 44 S130 52 147 32 S177 42 194 24 S219 25 240 10" fill="none" stroke="#9bb4e8" strokeWidth="2" />
                  <path d="M0 69 C24 64 34 70 52 52 S81 58 100 44 S130 52 147 32 S177 42 194 24 S219 25 240 10 V90 H0Z" fill="url(#verge-area)" opacity=".35" />
                  <defs><linearGradient id="verge-area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#9bb4e8" /><stop offset="1" stopColor="#9bb4e8" stopOpacity="0" /></linearGradient></defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      );

    case "lines":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#e8e0d5] px-[9%] py-[8%] text-[#34291f]">
          <div className="flex justify-between text-[clamp(5px,0.8vw,9px)] uppercase tracking-[0.18em] text-[#57483b]/65">
            <span>Solstice journal</span>
            <span>Issue 08</span>
          </div>
          <p className="mt-[8%] max-w-[72%] font-serif text-[clamp(20px,5vw,66px)] leading-[0.82] tracking-[-0.08em]">A quieter<br />kind of light.</p>
          <div className="absolute bottom-[9%] right-[9%] h-[39%] w-[45%] overflow-hidden bg-[linear-gradient(155deg,#d6aa80_0%,#b97859_43%,#4d413a_100%)]">
            <div className="absolute -right-[5%] top-[12%] h-[65%] aspect-square rounded-full bg-[#f0d19d] shadow-[0_0_24px_rgba(240,209,157,0.4)]" />
            <div className="absolute inset-x-0 bottom-0 h-[40%] bg-[#303b38] [clip-path:polygon(0_100%,22%_24%,42%_75%,63%_12%,100%_80%,100%_100%)]" />
          </div>
          <p className="absolute bottom-[11%] left-[9%] max-w-[33%] text-[clamp(4px,0.7vw,8px)] leading-relaxed text-[#57483b]/65">Stories for people who still like to take their time.</p>
        </div>
      );

    case "frame":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#e3e5e0] px-[9%] py-[8%] text-[#171917]">
          <div className="flex items-center justify-between text-[clamp(5px,0.8vw,9px)] uppercase tracking-[0.18em] text-[#171917]/55">
            <span>Forma foundry</span>
            <span>Variable / 01</span>
          </div>
          <div className="absolute inset-x-[8%] top-[19%] bottom-[20%] flex items-center justify-center border-y border-[#171917]/15">
            <span className="font-serif text-[clamp(88px,25vw,250px)] leading-[0.75] tracking-[-0.1em]">Ag</span>
          </div>
          <div className="absolute inset-x-[9%] bottom-[8%] flex items-center justify-between text-[clamp(5px,0.8vw,9px)] text-[#171917]/60">
            <span>Display / optical</span>
            <span className="flex items-center gap-2"><span className="h-px w-10 bg-[#171917]/35" /><span className="h-1.5 w-1.5 rounded-full bg-[#171917]" /></span>
          </div>
        </div>
      );

    case "split":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#1b2e2b] px-[9%] py-[8%] text-[#eaf4f1]">
          <div className="flex items-center justify-between border-b border-white/15 pb-[4%] text-[clamp(5px,0.8vw,9px)] uppercase tracking-[0.16em]">
            <span>Nord / Grid</span>
            <span className="text-white/45">Live network</span>
          </div>
          <div className="mt-[7%] flex items-end justify-between">
            <div>
              <p className="text-[clamp(5px,0.8vw,9px)] text-white/55">Renewable capacity</p>
              <p className="mt-1 text-[clamp(18px,4vw,45px)] font-medium tracking-[-0.06em]">18.4 <span className="text-[0.45em] text-white/50">GW</span></p>
            </div>
            <p className="rounded-full border border-[#a9d5b7]/30 px-2 py-1 text-[clamp(4px,0.65vw,7px)] text-[#a9d5b7]">+12.8% this year</p>
          </div>
          <div className="absolute inset-x-[9%] bottom-[9%] h-[39%] border-b border-l border-white/15">
            <div className="absolute inset-0 grid grid-cols-5">
              {[0, 1, 2, 3, 4].map((line) => <span key={line} className="border-r border-white/[0.07]" />)}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-full bg-[linear-gradient(180deg,rgba(169,213,183,0.25),rgba(169,213,183,0))] [clip-path:polygon(0_78%,16%_65%,31%_70%,47%_42%,63%_50%,80%_20%,100%_9%,100%_100%,0_100%)]" />
            <svg viewBox="0 0 240 90" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path d="M0 70 L38 58 L74 63 L112 39 L151 47 L192 18 L240 8" fill="none" stroke="#a9d5b7" strokeWidth="2" />
            </svg>
          </div>
        </div>
      );
  }
}

export function ProjectArtwork({
  project,
  className = "",
  showLabels = true,
}: ProjectArtworkProps) {
  const { accentBg, accentFg, title, category, year } = project;

  return (
    <div
      className={`relative isolate overflow-hidden select-none ${className}`}
      style={{ backgroundColor: accentBg, color: accentFg }}
    >
      <ProjectPreview project={project} />
      {showLabels && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-5 pb-5 pt-16 text-white">
          <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-white/70">
            <span>{category}</span>
            <span className="tabular-nums">{year}</span>
          </div>
          <p className="text-lg font-medium tracking-tight leading-snug">{title}</p>
        </div>
      )}
    </div>
  );
}
