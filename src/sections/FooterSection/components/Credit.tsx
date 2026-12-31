import { useLanguage } from "@/i18n";
export const Credit = () => {
  const { t } = useLanguage();
  return (
    <div className="bg-[#FAF6EF] box-border caret-transparent outline-[3px] text-center border-[#52171A]/10 py-4 border-t border-solid">
      <p className="text-[#52171A]/70 text-xs font-medium box-border caret-transparent leading-4 outline-[3px]">
        {t("credit.madeBy")}{" "}
        <a
          href="https://invitations.digitivaa.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-black text-[#52171A] box-border caret-transparent outline-[3px] underline hover:text-[#662428]"
        >
          Digitiva
        </a>
      </p>
    </div>
  );
};
