import { about } from "@/content/site";
import { Section } from "../Section";

export function About() {
  return (
    <Section
      id="about"
      headingClass="flex-[1_1_min(100%,460px)] self-start !text-[clamp(32px,4.6vw,60px)] !leading-[1.1]"
      aside={
        <div className="flex flex-[1_1_min(100%,380px)] flex-col gap-6">
          {about.paragraphs.map((text, i) => (
            <p key={i} className="text-[clamp(18px,1.6vw,21px)] leading-[1.7] text-mut">
              {text.split(" ").map((word, j) => (
                <span key={j} className="word">{word} </span>
              ))}
            </p>
          ))}
          <dl className="reveal grid grid-cols-2 gap-5 border-t border-line pt-6">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="label">{fact.label}</dt>
                <dd className="mt-1.5 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      }
    />
  );
}
