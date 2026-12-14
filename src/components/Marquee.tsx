import { skills } from "@/content/site";

/** Endless strip of skills. It is drawn twice so the loop has no visible seam. */
export function Marquee() {
  const row = skills.flatMap((group) => group.items);
  return (
    <div className="overflow-hidden border-y border-line py-[18px]">
      <div className="marquee flex w-max min-w-[200%] font-display text-[clamp(20px,3vw,34px)] font-medium whitespace-nowrap text-mut">
        {[0, 1].map((half) => (
          <div key={half} aria-hidden={half === 1} className="flex grow justify-around">
            {row.map((word, i) => (
              <span key={i} className="pr-10">
                {word} <span className="text-acc">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
