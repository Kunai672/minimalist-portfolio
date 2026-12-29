"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

const ease = "ease-[cubic-bezier(0.23,1,0.32,1)]";

const navItems = [
  { label: "Approach", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [time, setTime] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const { profile } = portfolioData;

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [profile.timezone]);

  useEffect(() => {
    const onScroll = () => setCollapsed(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node))
        setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <header className="text-foreground bg-background/80 sticky top-0 z-50 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-6">
        <Link
          href="/"
          aria-label={`${profile.name} - home`}
          className="inline-flex items-center transition-opacity hover:opacity-70"
        >
          <span
            className={`relative inline-flex h-10 items-center transition-[width] duration-300 ${ease} ${
              collapsed ? "w-[1.5rem]" : "w-[5.625rem]"
            }`}
          >
            <span
              className={`absolute left-0 text-[28px] leading-none font-semibold tracking-[-0.06em] transition-opacity duration-300 ${
                collapsed ? "opacity-0" : "opacity-100"
              }`}
            >
              {profile.wordmark}
            </span>
            <span
              className={`absolute left-0 text-[34px] leading-none font-semibold transition-opacity duration-300 ${
                collapsed ? "opacity-100" : "opacity-0"
              }`}
            >
              /
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <p className="text-foreground-soft mr-4 hidden text-sm md:block">
            {profile.location} <span aria-hidden="true">·</span>{" "}
            <time className="inline-block min-w-[8ch] tabular-nums">{time}</time>
          </p>
          <Link
            href="/contact"
            className={`bg-accent text-accent-foreground hidden h-10 items-center rounded-full px-4 text-sm transition-[opacity,transform] duration-150 ${ease} hover:opacity-80 active:scale-[0.97] md:inline-flex`}
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-80"
          >
            <span className="bg-foreground size-3 rounded-full" />
          </button>
          <div ref={wrapRef} className="relative">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="nav-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full pr-4 pl-3 text-sm transition-[background-color,transform,opacity] duration-150 ${ease} hover:bg-current/10 hover:opacity-80 active:scale-[0.97]`}
            >
              <span
                aria-hidden="true"
                className="grid grid-cols-2 gap-[3px]"
              >
                <span className="size-1 rounded-full bg-current" />
                <span className="size-1 rounded-full bg-current" />
                <span className="size-1 rounded-full bg-current" />
                <span className="size-1 rounded-full bg-current" />
              </span>
              <span aria-hidden="true">Menu</span>
            </button>
            <div
              id="nav-menu"
              inert={!open}
              className={`bg-foreground text-background absolute top-[calc(100%+8px)] right-0 min-w-72 origin-top-right overflow-hidden rounded-2xl shadow-[0_12px_32px_-8px_rgba(0,0,0,0.25),0_4px_12px_-2px_rgba(0,0,0,0.12)] transition-[opacity,transform] ${ease} md:min-w-80 ${
                open
                  ? "scale-100 opacity-100 duration-200"
                  : "pointer-events-none scale-95 opacity-0 duration-150"
              }`}
            >
              <div className="flex flex-col gap-5 p-6">
                <nav
                  aria-label="Primary"
                  className="[&:has(a:hover)_a:not(:hover)]:text-background/50 flex flex-col gap-2 text-2xl tracking-tight [&_a]:transition-colors [&_a]:duration-100"
                >
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`py-1 ${
                        pathname === item.href
                          ? "text-background"
                          : "text-background"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="border-background/15 border-t" />
                <div>
                  <p className="text-background/50 tracking-caption text-xs uppercase">
                    Resources
                  </p>
                  <ul className="[&:has(a:hover)_a:not(:hover)]:text-background/50 mt-3 flex flex-col gap-2 text-sm [&_a]:transition-colors [&_a]:duration-100">
                    {profile.socials.map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-background"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href={`mailto:${profile.email}`} className="text-background">
                        {profile.email}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
