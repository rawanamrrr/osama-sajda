import { EdgeStrip, type EdgeStripProps } from "@/sections/CountdownSection/components/EdgeStrip";
import { RibbonCountdown } from "@/sections/CountdownSection/components/RibbonCountdown";

type FramedCountdownProps = { top: EdgeStripProps; bottom: EdgeStripProps };

// The countdown inside the ribbon frame, between two decorated edges.
export const FramedCountdown = ({ top, bottom }: FramedCountdownProps) => (
  <section className="box-border overflow-hidden bg-[#52171A] text-[#F7F1EA] caret-transparent outline-[3px]">
    <EdgeStrip {...top} />
    <RibbonCountdown />
    <EdgeStrip {...bottom} />
  </section>
);
