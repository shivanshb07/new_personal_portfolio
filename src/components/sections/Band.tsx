import { band } from "@/content/site";

/** Two tilted lines of large words, scrolling in opposite directions. */
export function Band() {
  return (
    <div aria-hidden className="overflow-x-clip py-10">
      <div className="-mx-4 flex -rotate-2 flex-col gap-1.5 overflow-hidden border-y border-line bg-bg2 py-7 font-display text-[clamp(40px,7vw,96px)] leading-none font-bold tracking-[-0.03em] whitespace-nowrap">
        <Line offset={0} />
        <Line offset={2} reverse />
      </div>
    </div>
  );
}

function Line({ offset, reverse }: { offset: number; reverse?: boolean }) {
  const words = [...band.slice(offset), ...band.slice(0, offset)];
  return (
    <div className={`marquee flex w-max ${reverse ? "marquee-back" : ""}`}>
      {Array.from({ length: 6 }, () => words)
        .flat()
        .map((word, i) => (
          <span key={i} className="pr-10">
            <span className={i % 2 === (reverse ? 1 : 0) ? "outline-text" : "silver"}>{word}</span>
          </span>
        ))}
    </div>
  );
}
