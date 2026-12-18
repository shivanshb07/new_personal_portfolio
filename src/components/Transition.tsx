"use client";

import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
} from "react";

/** `scrollY` is set when returning to a spot on a page, instead of its top. */
type Destination = { href: string; label: string; scrollY?: number };
type Curtain = Destination & { phase: "cover" | "lift" };

type Navigation = { go: (to: Destination) => void; back: () => void };

const TransitionContext = createContext<Navigation>({ go: () => {}, back: () => {} });

/** Sweeps a curtain over the page, swaps the page behind it, then lifts it. */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [curtain, setCurtain] = useState<Curtain | null>(null);
  const [arrived, setArrived] = useState<Destination | null>(null);
  const cameFrom = useRef<{ path: string; scrollY: number } | null>(null);

  // The opening loader has finished by now, so later pages only wait for the curtain.
  useEffect(() => {
    const timer = setTimeout(() => document.documentElement.style.setProperty("--boot", "0.25s"), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Runs as the new page appears, while the curtain still hides it.
  useLayoutEffect(() => {
    if (arrived?.scrollY !== undefined) window.scrollTo({ top: arrived.scrollY, behavior: "instant" });
  }, [arrived]);

  function open(to: Destination) {
    router.push(to.href, { scroll: to.scrollY === undefined });
    setArrived(to);
  }

  function go(to: Destination) {
    if (curtain) return;
    cameFrom.current = { path: location.pathname, scrollY: window.scrollY };
    if (reduceMotion) startTransition(() => open(to));
    else setCurtain({ ...to, phase: "cover" });
  }

  /** Returns to the page and spot the visitor came from, or home if they came here directly. */
  function back() {
    const from = cameFrom.current;
    if (!from || from.path === location.pathname) go({ href: "/", label: "Home" });
    else go({ href: from.path, label: from.path === "/" ? "Home" : "Back", scrollY: from.scrollY });
  }

  function onAnimationComplete() {
    if (!curtain) return;
    if (curtain.phase === "lift") {
      setCurtain(null);
      return;
    }
    // One transition for both, so the curtain only lifts once the new page is ready.
    startTransition(() => {
      open(curtain);
      setCurtain({ ...curtain, phase: "lift" });
    });
  }

  return (
    <TransitionContext value={{ go, back }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      {curtain && (
        <motion.div
          aria-hidden
          data-curtain={curtain.phase}
          className="fixed inset-0 z-[55] flex items-center justify-center bg-fg p-6"
          initial={{ y: "100%" }}
          animate={{ y: curtain.phase === "cover" ? "0%" : "-100%" }}
          transition={{ duration: 0.42, ease: [0.7, 0, 0.3, 1], delay: curtain.phase === "lift" ? 0.15 : 0 }}
          onAnimationComplete={onAnimationComplete}
        >
          <span className="text-center font-display text-[clamp(36px,8vw,96px)] leading-none font-bold tracking-[-0.03em] text-inv">
            {curtain.label}
          </span>
        </motion.div>
      )}
    </TransitionContext>
  );
}

/** Scrolls to the top of the page and drops any #section from the address. */
export function scrollToTop() {
  scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
}

/** The footer link back to the top of the page. */
export function BackToTop({ className }: { className?: string }) {
  return (
    <button type="button" onClick={scrollToTop} className={className}>
      Back to top ↑
    </button>
  );
}

/** A link that plays the curtain between pages, and scrolls normally within one. */
export function TransitionLink({ href, label, ...props }: ComponentProps<typeof Link> & { href: string; label: string }) {
  const { go } = useContext(TransitionContext);
  return (
    <Link
      href={href}
      onNavigate={(e) => {
        const target = new URL(href, location.href);
        if (target.pathname === location.pathname) {
          // A link to this page with no section goes back to the top, and clears the section from the address.
          if (!target.hash) {
            e.preventDefault();
            scrollToTop();
            return;
          }
          // Next.js ignores a repeat click on the same section, so scroll there ourselves.
          if (target.hash && target.hash === location.hash) {
            e.preventDefault();
            document.getElementById(target.hash.slice(1))?.scrollIntoView();
          }
          return;
        }
        e.preventDefault();
        go({ href, label });
      }}
      {...props}
    />
  );
}

/** A pill that stays pinned under the header while its page scrolls. */
export function BackButton() {
  const { back } = useContext(TransitionContext);
  return (
    <div className="pointer-events-none sticky top-[88px] z-20 flex">
      <Link
        href="/"
        aria-label="Back to portfolio"
        onNavigate={(e) => {
          e.preventDefault();
          back();
        }}
        className="btn pointer-events-auto !min-h-11 border border-line bg-bg2 !pr-5 !pl-4 !text-sm shadow-[0_8px_24px_rgb(0_0_0/0.18)]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Back
      </Link>
    </div>
  );
}
