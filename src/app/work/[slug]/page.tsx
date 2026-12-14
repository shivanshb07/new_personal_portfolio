import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Picture } from "@/components/Picture";
import { Contact } from "@/components/sections/Contact";
import { TransitionLink } from "@/components/Transition";
import { projects } from "@/content/site";

// Every project in the content file gets a page. Any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

async function getProject(params: PageProps<"/work/[slug]">["params"]) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { name, summary } = await getProject(params);
  return { title: name, description: summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = await getProject(params);
  const story = [
    { title: "The problem", text: project.problem },
    { title: "What I did", text: project.approach },
    { title: "Outcome", text: project.outcome },
  ];
  return (
    <main id="top" className="relative">
      <article className="wrap flex flex-col gap-8 py-[clamp(32px,6vw,64px)]">
        <TransitionLink href="/#work" label="All work" className="label inline-flex min-h-11 items-center self-start hover:text-fg">
          ← Back to all work
        </TransitionLink>
        <p className="enter label">
          <span className="text-acc">Case study</span> · {project.year} · {project.role}
        </p>
        <h1 className="enter font-display text-[clamp(44px,8vw,112px)] leading-[0.95] font-bold tracking-[-0.04em] break-words">
          {project.name}
        </h1>
        <Picture
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          placeholder="Hero screenshot"
          sizes="(min-width: 1240px) 1130px, 92vw"
          preload
          className="enter aspect-[4/3] sm:aspect-[2/1] rounded-[20px] border border-line bg-bg2"
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-8">
          {story.map((part) => (
            <section key={part.title} className="reveal flex flex-col gap-2.5">
              <h2 className="label !text-acc">{part.title}</h2>
              <p className="leading-[1.7] text-mut">{part.text}</p>
            </section>
          ))}
        </div>
      </article>
      <Contact />
    </main>
  );
}
