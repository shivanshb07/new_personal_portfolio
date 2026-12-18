import { useId, type CSSProperties } from "react";
import { site } from "@/content/site";
import { SilverGradient } from "./Logo";
import { Picture } from "./Picture";
import { Tilt } from "./Tilt";
import { TransitionLink } from "./Transition";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

function Letters({ text }: { text: string }) {
  return (
    <span className="block">
      {[...text].map((c, i) => (
        <span key={i} className="letter silver">{c}</span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section className="wrap flex flex-col gap-[26px] pt-[clamp(40px,8vw,104px)] pb-[clamp(48px,7vw,80px)]">
      <p className="enter label flex items-center gap-2.5">
        <span className="size-2 rounded-full bg-acc" />
        {site.status}
      </p>

      <div className="flex flex-wrap items-center gap-x-[clamp(48px,7vw,112px)] gap-y-10">
        <h1
          className="enter font-display text-[clamp(64px,12vw,160px)] leading-[0.9] font-bold tracking-[-0.045em]"
          style={delay(0.1)}
          aria-label={`${site.firstName} ${site.lastName}`}
        >
          <span aria-hidden>
            <Letters text={site.firstName} />
            <Letters text={site.lastName} />
          </span>
        </h1>

        <div
          className="enter aspect-[4/5] w-[clamp(150px,19vw,250px)]"
          style={delay(0.2)}
        >
          <Tilt className="size-full">
            <div className="size-full rounded-[28px] border border-acc p-1.5">
              <Picture
                src={site.photo}
                alt={`${site.firstName} ${site.lastName}`}
                placeholder="Your photo"
                sizes="250px"
                preload
                className="size-full rounded-[22px] bg-bg2"
              />
            </div>
            <Emblem />
          </Tilt>
        </div>
      </div>

      <p className="enter max-w-[580px] text-[clamp(18px,2vw,22px)] leading-normal text-mut" style={delay(0.2)}>
        {site.intro}
      </p>

      <div className="enter flex flex-wrap gap-3" style={delay(0.3)}>
        <TransitionLink href="/work" label="Work" className="btn bg-fg text-inv">
          See my work
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </TransitionLink>
        <TransitionLink href="/contact" label="Contact" className="btn border border-line">Get in touch</TransitionLink>
      </div>
    </section>
  );
}

/** The rotating SB badge on the corner of the photo. */
function Emblem() {
  const id = useId();
  const letter = {
    y: 69,
    textAnchor: "middle" as const,
    fontWeight: 700,
    fontSize: 26,
    fill: `url(#${id})`,
    style: { fontFamily: "var(--font-display)" },
  };
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="absolute -right-8 -bottom-4 size-20 sm:-right-11 sm:-bottom-9 sm:size-28 rounded-full border border-line bg-bg">
      <SilverGradient id={id} />
      <g className="spin">
        <circle cx="60" cy="60" r="48" fill="none" stroke="var(--mut)" strokeWidth="6" strokeDasharray="1 4.03" opacity=".6" />
        <circle cx="60" cy="12" r="3.5" fill="var(--acc)" />
      </g>
      <circle className="spin-back" cx="60" cy="60" r="36" fill="none" stroke="var(--line)" strokeDasharray="14 6" />
      <text x="47" {...letter}>S</text>
      <text x="72" {...letter}>B</text>
    </svg>
  );
}
