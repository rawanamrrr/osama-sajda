import { Camera, Upload } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { albumUrl } from "@/sections/PhotosSection/album";
import { QrCode } from "@/sections/PhotosSection/components/QrCode";

// Guests add their photos of the evening to the couple's shared album.
export const PhotosSection = () => {
  const { t } = useLanguage();
  if (!albumUrl) return null;

  return (
    <section id="photos" className="bg-[#F5EFE6] px-6 pb-10 pt-2 text-center text-[#4A101D] md:pb-14">
      <Reveal>
        <Camera size={38} strokeWidth={1.1} aria-hidden="true" className="mx-auto mb-3 text-[#5B1523] md:h-11 md:w-11" />
        <h2 className="mb-3 font-heading text-4xl leading-10 ltr:text-[min(11.5vw,46px)] ltr:leading-[50px] md:text-6xl md:leading-[60px] ltr:md:text-[56px]">
          {t("photos.title")}
        </h2>
        <p className="mx-auto max-w-[310px] text-[17px] leading-6 text-[#4A101D]/85 md:max-w-[440px] md:text-xl md:leading-7">
          {t("photos.subtitle")}
        </p>
      </Reveal>
      <Reveal delay={0.15}>
        <div className="mx-auto mt-7 w-[212px] rounded-xl border border-[#C5A267]/30 bg-[#FAF6EF] p-2 shadow-sm md:w-[236px]">
          <div className="rounded-lg border border-[#C5A267]/60 p-4">
            <QrCode value={albumUrl} label={t("photos.qr")} className="block h-auto w-full text-[#5B1523]" />
          </div>
        </div>
        <p className="mt-3 text-sm leading-5 text-[#4A101D]/75 rtl:text-base">{t("photos.scan")}</p>
        <a
          href={albumUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#5B1523] bg-[#5B1523] px-7 py-2.5 text-[15.5px] leading-6 text-[#F5EFE6] transition-colors hover:bg-[#6C2738] md:py-3 md:text-lg"
        >
          <Upload size={17} strokeWidth={1.5} aria-hidden="true" />
          {t("photos.upload")}
        </a>
      </Reveal>
    </section>
  );
};
