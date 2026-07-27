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

  // Close drawer when resizing into desktop nav
  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navLinkClass = cn(
    "text-[0.72rem] xl:text-[0.8rem] uppercase tracking-[0.12em] xl:tracking-[0.14em] transition-colors",
    "py-2 min-h-[44px] flex items-center whitespace-nowrap shrink-0",
    scrolled
      ? "text-primary dark:text-white/90 hover:text-gold"
      : "lg:text-white/90 text-primary dark:text-white/90 hover:text-gold"
  );

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        scrolled
          ? "bg-cream/95 dark:bg-primary/95 backdrop-blur-xl py-3 shadow-glass"
          : "py-4 sm:py-5"
      )}
    >
      <div className="max-w-container mx-auto px-5 sm:px-7 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className={cn(
            "font-display text-[1.45rem] sm:text-[1.65rem] tracking-wide transition-colors leading-none shrink-0",
            scrolled ? "text-primary dark:text-white" : "text-white"
          )}
        >
          {brand.name}
        </a>

        <nav
          className={cn(
            "fixed lg:static inset-y-0 right-0 z-[110]",
            "flex flex-col lg:flex-row items-stretch lg:items-center",
            "h-[100dvh] lg:h-auto w-[min(320px,100vw)] lg:w-auto",
            "bg-cream dark:bg-[#1a222d] lg:bg-transparent",
            "px-8 pt-24 pb-8 lg:px-0 lg:py-0",
            "gap-1 lg:gap-5 xl:gap-7",
            "shadow-2xl lg:shadow-none",
            "transition-transform duration-500 ease-out",
            // Mobile drawer: off-canvas when closed. Desktop: always in place.
            open ? "translate-x-0" : "translate-x-full lg:translate-x-0",
            open ? "flex" : "hidden lg:flex"
          )}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              {l.label}
            </a>
          ))}

          <div className="mt-4 lg:mt-0 flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-3 xl:gap-4 lg:ml-1 pt-4 lg:pt-0 border-t lg:border-t-0 border-borderline dark:border-white/10 shrink-0">
            <button
              type="button"
              onClick={toggle}
              aria-label="Toggle dark mode"
              className={cn(
                "w-10 h-10 rounded-full border flex items-center justify-center transition-colors self-start lg:self-auto shrink-0",
                scrolled
                  ? "border-borderline text-primary dark:border-white/20 dark:text-white"
                  : "border-white/40 text-primary lg:text-white dark:text-white"
              )}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className={cn(
                "inline-flex items-center justify-center min-h-[44px] lg:min-h-[42px] rounded-full px-5 xl:px-7 py-2.5 text-xs uppercase tracking-wider font-medium transition-all text-center whitespace-nowrap shrink-0",
                scrolled
                  ? "bg-primary text-white dark:bg-gold dark:text-primary hover:bg-gold hover:text-primary"
                  : "bg-primary lg:bg-transparent lg:border lg:border-white/55 text-white hover:bg-gold lg:hover:bg-white hover:text-primary lg:hover:text-primary"
              )}
            >
              Book Now
            </a>
          </div>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 lg:hidden z-[120] shrink-0">
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle dark mode"
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center",
              open || scrolled ? "text-primary dark:text-white" : "text-white"
            )}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            {open ? (
              <X className="text-primary dark:text-white" />
            ) : (
              <Menu className={scrolled ? "text-primary dark:text-white" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {open && (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="fixed inset-0 bg-primary/50 backdrop-blur-[2px] z-[105] lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
