import paper from "@/assets/countdown-paper.webp";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { TornEdge } from "@/sections/CountdownSection/components/TornEdge";
import { Swans } from "@/sections/InvitationSection/components/Swans";

export const InvitationSection = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-[#F5EFE6] box-border caret-transparent outline-[3px] overflow-hidden px-6 pb-16 md:px-12 md:pb-24">
      {/* The burgundy at the foot of the hero carries on here and ends in torn paper. */}
      <div
        aria-hidden="true"
        className="relative -mx-6 mb-14 h-10 bg-[#6C2235] [background-size:540px_auto] md:-mx-12 md:mb-20 md:h-14"
        style={{ backgroundImage: `url(${paper})` }}
      >
        <TornEdge side="bottom" />
      </div>
      <div className="box-border max-w-xs text-center mx-auto md:max-w-lg">
        <Reveal variant="scale">
          <Swans className="block text-[#5B1523] w-[166px] h-auto mx-auto mb-4 md:w-56 md:mb-6" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading text-[#5B1523]/75 text-[26px] leading-[1] max-w-[190px] ltr:max-w-[230px] ltr:text-[38px] ltr:md:max-w-[330px] ltr:md:text-[54px] mx-auto mb-6 md:text-4xl md:leading-[1.05] md:max-w-[270px] rtl:max-w-none rtl:leading-normal">
            {t("hero.together")}
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-[#5B1523]/85 text-balance text-[17px] leading-[25px] md:text-xl md:leading-8">
            {t("invite.text")}
          </p>
        </Reveal>
      </div>
    </section>
  );
};
