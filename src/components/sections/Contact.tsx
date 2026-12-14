import { site, socials } from "@/content/site";
import { MaybeLink } from "../MaybeLink";
import { Section } from "../Section";
import { TransitionLink } from "../Transition";

const profiles = [
  {
    ...socials.linkedin,
    site: "LinkedIn",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </>
    ),
  },
  {
    ...socials.instagram,
    site: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5v.01" />
      </>
    ),
  },
  {
    ...socials.github,
    site: "GitHub",
    icon: (
      <>
        <circle cx="6" cy="5" r="2" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="8" r="2" />
        <path d="M6 7v10M18 10c0 4-6 3-11 8" />
      </>
    ),
  },
];

export function Contact() {
  return (
    <Section id="contact" headingClass="flex-[1_1_min(100%,520px)] !text-[clamp(40px,8vw,112px)]" aside={<Globe />}>
      <div className="reveal flex flex-wrap items-center justify-between gap-4">
        <a href={`mailto:${site.email}`} className="btn bg-fg text-inv">{site.email}</a>
        <TransitionLink href="/resume" label="Resume" className="btn border border-line">
          View my resume
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M7 3h7l5 5v13H7zM14 3v5h5" />
          </svg>
        </TransitionLink>
      </div>
      <div className="stagger-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
        {profiles.map((profile) => (
          <MaybeLink key={profile.site} url={profile.url} className="card social reveal flex min-h-[220px] flex-col justify-between gap-7 p-7">
            <div className="flex items-start justify-between">
              <span className="flex size-14 items-center justify-center rounded-2xl border border-line">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  {profile.icon}
                </svg>
              </span>
              <span aria-hidden className="arrow text-2xl text-acc">↗</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="label">{profile.site}</p>
              <p className="font-display text-[clamp(22px,2.2vw,28px)] font-semibold">{profile.name}</p>
              <p className="font-mono text-[13px] text-mut">{profile.note}</p>
            </div>
          </MaybeLink>
        ))}
      </div>
    </Section>
  );
}

function Globe() {
  return (
    <svg viewBox="0 0 240 240" aria-hidden className="reveal w-[min(240px,50vw)]" fill="none">
      <g stroke="var(--mut)" opacity=".7">
        <circle cx="120" cy="120" r="100" />
        <ellipse cx="120" cy="120" rx="100" ry="30" />
        <ellipse cx="120" cy="80" rx="86" ry="22" />
        <ellipse cx="120" cy="160" rx="86" ry="22" />
        {[0, -2, -4, -6].map((delay) => (
          <circle key={delay} className="meridian" cx="120" cy="120" r="100" style={{ animationDelay: `${delay}s` }} />
        ))}
      </g>
      <circle className="spin" cx="120" cy="120" r="100" stroke="var(--acc)" strokeWidth="1.5" strokeDasharray="2 10" />
    </svg>
  );
}
