import { experience } from "@/content/site";
import { Section } from "../Section";

export function Experience() {
  return (
    <Section id="experience">
      <ol className="border-t border-line">
        {experience.map((job, i) => (
          <li key={i} className="reveal row flex flex-wrap gap-x-10 gap-y-3 border-b border-line py-8">
            <p className="label shrink-0 basis-[180px] pt-2">{job.dates}</p>
            <div className="flex flex-[1_1_min(100%,300px)] flex-col gap-2">
              <h3 className="font-display text-2xl font-semibold">{job.role}</h3>
              <p className="text-acc">{[job.company, job.location].filter(Boolean).join(" · ")}</p>
              {job.stack && <p className="label">{job.stack}</p>}
              <p className="mt-1.5 leading-relaxed text-mut">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
