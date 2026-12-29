import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FilmThumb } from "../components/FilmThumb";
import { MixDeck } from "../components/MixDeck";

/** The promise, and under it two tracks that slide onto one another's beat. */
export function Hero() {
  const { t } = useTranslation();
  const [shift, setShift] = useState(6.5);
  useEffect(() => {
    const timer = window.setTimeout(() => setShift(0), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="top" className="pt-24 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h1 className="-ml-[0.055em] text-[clamp(2.1rem,10.4vw,7.8rem)] font-black leading-[0.9] tracking-[-0.035em]">
          {t("home.titleA")}
          <br />
          <span className="text-accent">{t("home.titleB")}</span>
        </h1>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <p className="max-w-lg text-lg leading-relaxed text-fog">{t("home.subtitle")}</p>
          <div>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
              <a
                href="#download"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 font-bold text-black hover:bg-white"
              >
                {t("home.download")} <ArrowDown size={17} aria-hidden />
              </a>
              <FilmThumb of="home" />
            </div>
            <p className="mt-3 text-sm text-muted">{t("home.note")}</p>
          </div>
        </div>
      </div>
      <div className="mt-10 sm:mt-12">
        <MixDeck shift={shift} />
      </div>
    </section>
  );
}
