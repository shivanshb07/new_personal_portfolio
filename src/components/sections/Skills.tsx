import type { CSSProperties } from "react";
import { skills } from "@/content/site";
import { skillLogos } from "@/content/skill-logos";
import { Section } from "../Section";

export function Skills() {
  return (
    <Section id="skills" aside={<Orbits />}>
      <div className="stagger-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
        {skills.map((group) => (
          <div key={group.title} className="card reveal flex flex-col gap-[18px] p-7">
            <h3 className="font-display text-[22px] font-semibold">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Skill key={item} name={item} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** A skill chip, with its logo when it has one. */
function Skill({ name }: { name: string }) {
  const logo = skillLogos[name];
  if (!logo) return <li className="chip">{name}</li>;
  const colours = { "--brand": logo.brand, "--brand-light": logo.brandLight ?? logo.brand } as CSSProperties;
  return (
    <li className="chip inline-flex items-center gap-2" style={colours}>
      <svg viewBox={logo.viewBox} aria-hidden className="chip-logo size-4 shrink-0 fill-current">
        <path d={logo.path} />
      </svg>
      {name}
    </li>
  );
}

function Orbits() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden className="reveal w-[min(220px,40vw)]" fill="none" stroke="var(--line)" strokeWidth="1.2">
      <g className="spin">
        <ellipse cx="110" cy="110" rx="100" ry="38" />
        <circle cx="210" cy="110" r="5" fill="var(--acc)" stroke="none" />
      </g>
      <g className="spin-back">
        <ellipse cx="110" cy="110" rx="38" ry="100" />
        <circle cx="110" cy="10" r="4" fill="var(--mut)" stroke="none" />
      </g>
      <g className="spin">
        <circle cx="110" cy="110" r="72" strokeDasharray="3 6" />
        <circle cx="38" cy="110" r="3.5" fill="var(--fg)" stroke="none" />
      </g>
      <circle cx="110" cy="110" r="26" fill="var(--bg2)" stroke="var(--acc)" strokeWidth="1.5" />
      <text x="110" y="118" textAnchor="middle" fontWeight={700} fontSize={22} fill="var(--fg)" stroke="none" style={{ fontFamily: "var(--font-display)" }}>
        SB
      </text>
    </svg>
  );
}
