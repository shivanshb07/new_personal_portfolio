import { projects } from "@/content/site";
import { Picture } from "../Picture";
import { Section } from "../Section";
import { TransitionLink } from "../Transition";

export function Work() {
  return (
    <Section id="work">
      <div className="stagger-2 grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-6">
        {projects.map((project) => (
          <TransitionLink
            key={project.slug}
            href={`/work/${project.slug}`}
            label={project.name}
            className="card reveal flex flex-col gap-[18px] p-4"
          >
            <Picture
              src={project.image}
              alt=""
              placeholder="Project screenshot"
              sizes="(min-width: 1000px) 550px, 90vw"
              className="aspect-[16/10] rounded-xl bg-line"
            />
            <div className="flex flex-col gap-2 px-2 pb-2">
              <h3 className="flex justify-between gap-3 font-display text-2xl font-semibold">
                {project.name}
                <span aria-hidden className="text-acc">↗</span>
              </h3>
              <p className="leading-relaxed text-mut">{project.summary}</p>
            </div>
          </TransitionLink>
        ))}
      </div>
    </Section>
  );
}
