import { NamesLine } from "@/components/NamesLine";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import paper from "@/assets/countdown-paper.webp";
import tear from "@/assets/countdown-tear-top.webp";

export const WeddingFooter = () => {
  const { t, lang } = useLanguage();
  return (
    <footer className="relative bg-[#F5EFE6] box-border caret-transparent outline-[3px] text-center">
      <Reveal>
        <div className="relative z-10 items-center box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] pt-10 text-[#52171A] md:pt-12">
          <p className="text-3xl box-border caret-transparent leading-9 min-h-[auto] min-w-[auto] outline-[3px] mt-1 mb-1 font-names md:text-4xl">
            <span className={lang === "ar" ? "" : "sr-only"}>
              {t("names.first")} <span className="px-1">{t("names.and")}</span> {t("names.second")}
            </span>
            {lang !== "ar" && <NamesLine className="mx-auto mb-2 block h-auto w-[256px] text-[#52171A] md:w-[330px]" />}
          </p>
          <p className="text-sm text-[#52171A]/85 box-border caret-transparent tracking-[0.5px] leading-5 min-h-[auto] min-w-[auto] outline-[3px]">
            {t("footer.note")}
          </p>
        </div>
      </Reveal>
      {/* The same torn paper and burgundy as the hero and the countdown. */}
      <div aria-hidden="true" className="relative mt-10 h-[104px] overflow-hidden bg-[#52171A] [background-size:540px_auto] md:mt-14 md:h-[150px]" style={{ backgroundImage: `url(${paper})` }}>
        <div className="absolute inset-x-0 -top-[14px] h-[64px] bg-repeat-x bg-left-top [background-size:auto_100%] md:-top-5 md:h-[92px]" style={{ backgroundImage: `url(${tear})` }}></div>
      </div>
    </footer>
  );
};
