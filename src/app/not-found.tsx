import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { TransitionLink } from "@/components/Transition";

export const metadata: Metadata = { title: "Page not found" };

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;
const quickLinks = ["/about", "/work", "/resume", "/contact"];

/** Shown for any address that isn't part of the site. */
export default function NotFound() {
  return (
    <main className="wrap relative flex min-h-[calc(100dvh-160px)] flex-col items-center justify-center gap-7 py-[clamp(48px,8vw,96px)] text-center">
      <p className="enter label flex items-center gap-2.5">
        <span className="size-2 rounded-full bg-acc" />
        Error 404 · Page not found
      </p>

      <h1
        aria-label="404"
        className="enter flex items-center justify-center gap-[clamp(4px,1vw,16px)] font-display text-[clamp(120px,26vw,300px)] leading-[0.85] font-bold tracking-[-0.06em]"
        style={delay(0.1)}
      >
        <span className="letter silver" aria-hidden>4</span>
        <span className="nf-zero" aria-hidden>
          <svg viewBox="0 0 220 220" width="100%" height="100%">
            <defs>
              <linearGradient id="nf-o" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--s2)" />
                <stop offset="1" stopColor="var(--s1)" />
              </linearGradient>
            </defs>
            <circle cx="110" cy="110" r="96" fill="none" stroke="url(#nf-o)" strokeWidth="26" />
            <g className="spin">
              <circle cx="110" cy="110" r="66" fill="none" stroke="var(--mut)" strokeWidth="5" strokeDasharray="1.5 7" opacity=".7" />
              <circle cx="110" cy="44" r="6" fill="var(--acc)" />
            </g>
            <circle className="spin-back" cx="110" cy="110" r="46" fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="16 8" />
            <g style={{ fontFamily: "var(--font-display)" }} fontWeight="700" fontSize="40" fill="url(#nf-o)" textAnchor="middle">
              {/* One word, anchored at the exact centre, so "SB" sits in the middle of the 0. */}
              <text x="110" y="110" dominantBaseline="central" letterSpacing="0">SB</text>
            </g>
          </svg>
        </span>
        <span className="letter silver" aria-hidden>4</span>
      </h1>

      <h2 className="enter font-display text-[clamp(28px,4vw,48px)] leading-[1.1] font-bold tracking-[-0.03em]" style={delay(0.2)}>
        This page wandered off.
      </h2>
      <p className="enter max-w-[520px] text-[clamp(16px,1.6vw,19px)] leading-relaxed text-mut" style={delay(0.2)}>
        The link you followed doesn&apos;t exist on this site. It may have been moved, or the address has a typo.
      </p>

      <TransitionLink href="/" label="Home" className="enter btn bg-fg text-inv" style={delay(0.3)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Go back to home
      </TransitionLink>

      <nav aria-label="Pages" className="enter flex flex-col items-center gap-3 pt-4" style={delay(0.4)}>
        <p className="label !text-[11px]">Or jump to</p>
        <div className="flex flex-wrap justify-center gap-2">
          {quickLinks.map((href) => (
            <TransitionLink key={href} href={href} label={href.slice(1)} className="chip !min-h-11 !px-4 inline-flex items-center hover:border-acc">
              {href}
            </TransitionLink>
          ))}
        </div>
      </nav>

      <p className="enter label !normal-case !tracking-[0.06em]" style={delay(0.5)}>
        Lost? The SB logo always takes you home.
      </p>
    </main>
  );
}
