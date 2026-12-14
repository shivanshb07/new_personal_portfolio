import { highlights } from "@/content/site";
import { Picture } from "../Picture";
import { Section } from "../Section";

export function Highlights() {
  return (
    <Section id="highlights">
      <div className="stagger-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
        {highlights.map((moment, i) => (
          <article key={i} className="card reveal flex flex-col gap-4 p-3.5">
            <Picture
              src={moment.image}
              alt=""
              placeholder="Moment photo"
              sizes="(min-width: 1000px) 360px, 90vw"
              className="aspect-[4/3] rounded-xl bg-line"
            />
            <div className="flex flex-col gap-2 px-2 pb-3">
              <p className="label">
                <span className="text-acc">{String(i + 1).padStart(2, "0")}</span> · {moment.date}
              </p>
              <h3 className="font-display text-[22px] font-semibold">{moment.title}</h3>
              <p className="leading-relaxed text-mut">{moment.text}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
