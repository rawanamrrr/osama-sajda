import paper from "@/assets/countdown-paper.webp";
import { RibbonCountdown } from "@/sections/CountdownSection/components/RibbonCountdown";
import { TornEdge } from "@/sections/CountdownSection/components/TornEdge";

// Design A: the cream page torn open over burgundy paper, with the ribbon frame inside.
export const TornPaper = () => (
  <section
    className="relative box-border overflow-hidden bg-[#6C2235] bg-center py-[72px] text-[#F7F1EA] caret-transparent outline-[3px] [background-size:540px_auto] md:py-[96px]"
    style={{ backgroundImage: `url(${paper})` }}
  >
    <div aria-hidden="true" className="absolute inset-0 shadow-[inset_0_0_90px_#2b081266]"></div>
    <TornEdge side="top" />
    <TornEdge side="bottom" />
    <div className="relative [text-shadow:0_1px_2px_#2b0812aa]">
      <RibbonCountdown />
    </div>
  </section>
);
