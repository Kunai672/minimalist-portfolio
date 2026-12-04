import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

const link = "text-foreground hover:text-foreground-muted transition-colors";

export function Footer() {
  const { profile, services } = portfolioData;

  return (
    <footer className="border-border bg-background mt-auto border-t">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <p className="text-foreground-soft text-base">Studio</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              <li className="text-foreground">{profile.tagline}</li>
              <li className="text-foreground-muted">
                {profile.locationFull}
              </li>
              <li className="text-foreground-muted">
                © 2026 {profile.name}
              </li>
            </ul>
          </div>
          <nav aria-label="Site">
            <p className="text-foreground-soft text-base">Site</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              {[
                ["Approach", "/about"],
                ["Work", "/work"],
                ["Services", "/services"],
                ["Testimonials", "/testimonials"],
                ["Journal", "/journal"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link className={link} href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <p className="text-foreground-soft text-base">Services</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              {services.items.map((s) => (
                <li key={s.slug}>
                  <Link className={link} href={`/services#${s.slug}`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Social">
            <p className="text-foreground-soft text-base">Social</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} className={link}>
                  {profile.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-20 overflow-hidden lg:mt-28">
          <Link
            href="/"
            aria-label={`${profile.name} - home`}
            className="text-foreground hover:text-foreground-muted block text-center text-[min(26vw,20rem)] leading-[0.85] font-semibold tracking-[-0.07em] transition-colors"
          >
            {profile.wordmark}
          </Link>
        </div>
      </div>
      <div className="border-border border-t">
        <div className="text-foreground-soft mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-6 py-6 text-xs">
          <Link className="hover:text-foreground transition-colors" href="/privacy">
            Privacy
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="hover:text-foreground transition-colors" href="/legal">
            Legal notice
          </Link>
        </div>
      </div>
    </footer>
  );
}
