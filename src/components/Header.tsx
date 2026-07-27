"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";
import { brand } from "@/lib/brand";

const links = [
  { href: "#gallery", label: "Gallery" },
  { href: "#services", label: "Services" },
  { href: "#artists", label: "Artists" },
  { href: "#membership", label: "Membership" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const linkTone = scrolled
    ? "text-primary/75 dark:text-white/70 hover:text-gold"
    : "text-primary/80 lg:text-white/75 dark:text-white/70 hover:text-gold lg:hover:text-white";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        scrolled
          ? "bg-cream/92 dark:bg-[#121820]/92 backdrop-blur-xl py-3 shadow-glass border-b border-gold/15 dark:border-white/5"
          : "py-5 sm:py-6 border-b border-transparent"
      )}
    >
      <div className="max-w-container mx-auto px-5 sm:px-7 relative flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        {/* —— Brand —— */}
        <a
          href="#hero"
          className="group relative z-[1] flex flex-col items-start lg:items-center lg:justify-self-center shrink-0"
        >
          <span
            className={cn(
              "font-display text-[1.5rem] sm:text-[1.7rem] tracking-[0.04em] leading-none transition-colors",
              scrolled || open ? "text-primary dark:text-white" : "text-white"
            )}
          >
            {brand.name}
          </span>
          <span
            className={cn(
              "mt-1 text-[0.58rem] uppercase tracking-[0.32em] font-medium transition-colors",
              scrolled || open ? "text-gold" : "text-gold-soft/90"
            )}
          >
            Nail Studio
          </span>
          <span
            className="mt-1.5 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full"
            aria-hidden
          />
        </a>

        {/* —— Desktop nav (left column) —— */}
        <nav
          className="hidden lg:flex items-center justify-self-start gap-1 xl:gap-2 order-first"
          aria-label="Primary"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "relative px-2.5 xl:px-3 py-2 text-[0.68rem] xl:text-[0.72rem] uppercase tracking-[0.16em] transition-colors duration-300",
                "after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100",
                linkTone
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* —— Desktop actions (right column) —— */}
        <div className="hidden lg:flex items-center justify-self-end gap-3 xl:gap-4">
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle dark mode"
            className={cn(
              "w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 hover:border-gold hover:text-gold",
              scrolled
                ? "border-borderline/80 text-primary/70 dark:border-white/15 dark:text-white/80"
                : "border-white/35 text-white/85"
            )}
          >
            {theme === "dark" ? <Sun size={14} strokeWidth={1.75} /> : <Moon size={14} strokeWidth={1.75} />}
          </button>

          <a
            href="#contact"
            className={cn(
              "group/cta relative inline-flex items-center justify-center overflow-hidden",
              "min-h-[42px] rounded-full px-6 xl:px-7 text-[0.68rem] uppercase tracking-[0.18em] font-medium",
              "transition-all duration-300",
              scrolled
                ? "bg-primary text-white dark:bg-gold dark:text-primary hover:bg-gold hover:text-primary dark:hover:bg-gold-soft"
                : "border border-gold/70 text-white hover:border-gold hover:bg-gold hover:text-primary"
            )}
          >
            <span className="relative z-[1]">Book Now</span>
          </a>
        </div>

        {/* —— Mobile controls —— */}
        <div className="flex items-center gap-1 sm:gap-2 lg:hidden z-[120] shrink-0">
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle dark mode"
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
              open || scrolled ? "text-primary dark:text-white" : "text-white"
            )}
          >
            {theme === "dark" ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
          </button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "w-11 h-11 flex items-center justify-center rounded-full transition-colors",
              "hover:bg-black/5 dark:hover:bg-white/5",
              open && "bg-black/5 dark:bg-white/5"
            )}
          >
            {open ? (
              <X className="text-primary dark:text-white" size={22} strokeWidth={1.5} />
            ) : (
              <Menu
                className={scrolled ? "text-primary dark:text-white" : "text-white"}
                size={22}
                strokeWidth={1.5}
              />
            )}
          </button>
        </div>
      </div>

      {/* —— Mobile drawer —— */}
      <nav
        className={cn(
          "lg:hidden fixed inset-y-0 right-0 z-[110] flex flex-col",
          "h-[100dvh] w-[min(340px,88vw)]",
          "bg-cream dark:bg-[#1a222d]",
          "px-8 pt-28 pb-10",
          "shadow-[-20px_0_60px_rgba(31,41,55,0.18)]",
          "transition-transform duration-500 ease-out",
          open ? "translate-x-0" : "translate-x-full pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div className="absolute top-8 left-8 right-8 flex items-center justify-between">
          <div>
            <p className="font-display text-xl text-primary dark:text-white tracking-wide">{brand.name}</p>
            <p className="text-[0.55rem] uppercase tracking-[0.3em] text-gold mt-1">Menu</p>
          </div>
        </div>

        <div className="flex flex-col gap-1 mt-2">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "group flex items-baseline gap-4 py-3.5 border-b border-borderline/70 dark:border-white/10",
                "text-primary dark:text-white transition-colors hover:text-gold"
              )}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
            >
              <span className="text-[0.6rem] tracking-[0.2em] text-gold/70 font-medium tabular-nums w-5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-[1.35rem] tracking-wide">{l.label}</span>
            </a>
          ))}
        </div>

        <div className="mt-auto pt-8 flex flex-col gap-4">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center min-h-[50px] rounded-full bg-primary text-white dark:bg-gold dark:text-primary px-7 text-xs uppercase tracking-[0.18em] font-medium transition-all hover:bg-gold hover:text-primary"
          >
            Book Appointment
          </a>
          <p className="text-center text-[0.65rem] tracking-[0.12em] text-body/60 dark:text-white/40 uppercase">
            {brand.hours.split("·")[0].trim()}
          </p>
        </div>
      </nav>

      {open && (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="fixed inset-0 bg-primary/55 backdrop-blur-[3px] z-[105] lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
