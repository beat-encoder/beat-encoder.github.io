import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

/** The opening of a detail page: its name, the promise and one demo. */
export function PageHero({ of, name, children }: { of: "hub" | "mix"; name: string; children: ReactNode }) {
  const { t } = useTranslation();
  return (
    <section id="top" className="pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-lg font-bold text-accent">{name}</p>
        <h1 className="mt-3 text-balance text-[clamp(2.6rem,7.2vw,5.5rem)] font-black leading-[0.95] tracking-[-0.03em]">
          {t(`${of}.titleA`)} <span className="text-accent">{t(`${of}.titleB`)}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fog">{t(`${of}.subtitle`)}</p>
      </div>
      {children}
    </section>
  );
}
