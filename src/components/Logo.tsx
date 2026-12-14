import { useId } from "react";

/** The SB mark: a rounded square that draws itself around two silver letters. */
export function Logo({ size, stroke = 5, label }: { size: number; stroke?: number; label?: string }) {
  const id = useId();
  const letter = {
    className: "logo-letter",
    y: 79,
    textAnchor: "middle" as const,
    fontWeight: 700,
    fontSize: 54,
    fill: `url(#${id})`,
    style: { fontFamily: "var(--font-display)" },
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <SilverGradient id={id} />
      <rect className="logo-ring" x="4" y="4" width="112" height="112" rx="30" fill="none" stroke="var(--acc)" strokeWidth={stroke} pathLength={1} />
      <text x="42" {...letter}>S</text>
      <text x="77" {...letter}>B</text>
    </svg>
  );
}

export function SilverGradient({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--s2)" }} />
        <stop offset="1" style={{ stopColor: "var(--s1)" }} />
      </linearGradient>
    </defs>
  );
}
