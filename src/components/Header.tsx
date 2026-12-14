"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";
import { sections, site } from "@/content/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { TransitionLink } from "./Transition";
import { useActiveSection } from "./useActiveSection";

const menuLinks = [
  ...sections.map((s) => ({ href: `/#${s.id}`, label: s.nav })),
  { href: "/resume", label: "Resume" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();

  // While the mobile menu is open the page behind it does not scroll. Escape
  // closes it, and so does growing to a width that has the full menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-[52] flex items-center justify-between gap-3 border-b border-line px-[clamp(20px,4vw,56px)] py-3.5 backdrop-blur-[14px]">
        <TransitionLink
          href="/#top"
          label="Home"
          onClick={() => setOpen(false)}
          aria-label={`${site.firstName} ${site.lastName}, back to top`}
          className="brand flex min-h-11 items-center gap-3"
        >
          <Logo size={40} />
          <span className="hidden font-display text-xl font-bold tracking-tight whitespace-nowrap sm:block">
            {site.firstName} {site.lastName}
          </span>
        </TransitionLink>

        <nav aria-label="Main" className="hidden xl:flex">
          {sections.map((s) => (
            <TransitionLink
              key={s.id}
              href={`/#${s.id}`}
              label={s.nav}
              aria-current={active === s.id ? "location" : undefined}
              className="nav-link"
            >
              {s.nav}
            </TransitionLink>
          ))}
        </nav>

        <div className="flex gap-2">
          <TransitionLink
            href="/resume"
            label="Resume"
            className="btn hidden !min-h-11 border border-line !px-[18px] !text-sm xl:inline-flex"
          >
            Resume
          </TransitionLink>
          <ThemeToggle />
          <button
            className="icon-btn xl:!hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>

        <motion.div
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-acc"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-bg px-6 pt-24 pb-8 xl:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {menuLinks.map((link, i) => (
                <TransitionLink
                  key={link.href}
                  {...link}
                  onClick={() => setOpen(false)}
                  aria-current={link.href === `/#${active}` ? "location" : undefined}
                  className="enter font-display text-[40px] leading-tight font-bold tracking-tight aria-[current]:text-mut"
                  style={{ "--boot": "0s", "--d": `${i * 0.04}s` } as CSSProperties}
                >
                  {link.label}
                </TransitionLink>
              ))}
            </nav>
            <p className="label mt-8">{site.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
