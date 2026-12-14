import { sections } from "@/content/site";

type Props = {
  id: string;
  /** Sits beside the heading. */
  aside?: React.ReactNode;
  headingClass?: string;
  children?: React.ReactNode;
};

/** The frame every section shares: number, name, heading, then its content. */
export function Section({ id, aside, headingClass = "", children }: Props) {
  const index = sections.findIndex((s) => s.id === id);
  const s = sections[index];
  return (
    <section id={id} className="wrap scroll-mt-[72px]">
      <div className="flex flex-col gap-[clamp(28px,4vw,48px)] border-t border-line py-[clamp(64px,10vw,120px)]">
        <p className="reveal label">
          <span className="text-acc">{String(index + 1).padStart(2, "0")}</span> — {s.nav}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
          <h2 className={`reveal heading ${headingClass}`}>
            {s.before}
            {s.highlight && <span className="underline-sweep">{s.highlight}</span>}
            {s.middle}
            <span className="silver">{s.silver}</span>
            {s.after}
          </h2>
          {aside}
        </div>
        {children}
      </div>
    </section>
  );
}
