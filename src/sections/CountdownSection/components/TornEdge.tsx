import tearTop from "@/assets/countdown-tear-top.webp";
import tearBottom from "@/assets/countdown-tear-bottom.webp";

type TornEdgeProps = { side: "top" | "bottom" };

// The cream page torn open above and below the burgundy paper.
// The strip repeats seamlessly, so it covers any screen width.
export const TornEdge = ({ side }: TornEdgeProps) => {
  const top = side === "top";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 h-[64px] bg-repeat-x [background-size:auto_100%] md:h-[92px] ${
        top ? "-top-[14px] bg-left-top md:-top-5" : "-bottom-[14px] bg-left-bottom md:-bottom-5"
      }`}
      style={{ backgroundImage: `url(${top ? tearTop : tearBottom})` }}
    ></div>
  );
};
