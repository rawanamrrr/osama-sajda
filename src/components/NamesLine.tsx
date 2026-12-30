import { LETTERING } from "@/components/lettering";

// Hero handwriting set on one line. Each part moves from its place in the artwork ([left, baseline]) to x on a shared baseline.
const PARTS = [
  { part: "first", left: 33.1, baseline: 90.8, x: 0, scale: 1 },
  { part: "and", left: 264.9, baseline: 441.8, x: 190, scale: 0.9 },
  { part: "second", left: 32.8, baseline: 90.8, x: 247, scale: 1 },
] as const;

export const NamesLine = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 -66 421 93" aria-hidden="true" fill="currentColor" className={className}>
    {PARTS.map(({ part, left, baseline, x, scale }) => (
      <path
        key={part}
        d={LETTERING[part][1]}
        transform={`translate(${x} 0) scale(${scale}) translate(${-left} ${-baseline})`}
      />
    ))}
  </svg>
);
