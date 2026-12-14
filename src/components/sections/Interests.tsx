import { interests } from "@/content/site";
import { Picture } from "../Picture";
import { Section } from "../Section";

export function Interests() {
  return (
    <Section id="interests">
      <div className="stagger-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
        {interests.map((interest, i) => (
          <div key={i} className="card reveal flex flex-col gap-4 p-3.5">
            <Picture
              src={interest.image}
              alt=""
              placeholder="Interest photo"
              sizes="(min-width: 1000px) 360px, 90vw"
              className="aspect-[4/5] rounded-xl bg-line"
            />
            <div className="flex items-baseline justify-between gap-3 px-2 pb-2.5">
              <h3 className="font-display text-2xl font-semibold">{interest.name}</h3>
              <span aria-hidden className="label !text-acc">{String(i + 1).padStart(2, "0")}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
