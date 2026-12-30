import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { CountdownGrid } from "@/sections/CountdownSection/components/CountdownGrid";
import { RibbonFrame } from "@/sections/CountdownSection/components/RibbonFrame";

// The title and numbers inside the frame of ribbons and bows.
// Text inside is sized in cqw, so it always keeps its place within the ribbons.
export const RibbonCountdown = () => {
  const { t } = useLanguage();
  return (
    <div className="relative mx-auto my-3.5 w-[79vw] max-w-[520px] [container-type:inline-size] md:my-8">
      <Reveal variant="fade" duration={1}>
        <RibbonFrame className="block w-full h-auto text-[#EFDFC4] opacity-60" />
      </Reveal>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <Reveal>
          <h2 className="font-heading font-normal text-[17.5cqw] leading-none [-webkit-text-stroke:0.35px_currentColor] rtl:text-[11cqw] rtl:leading-tight">
            {t("count.title")}
          </h2>
        </Reveal>
        <CountdownGrid />
      </div>
    </div>
  );
};
