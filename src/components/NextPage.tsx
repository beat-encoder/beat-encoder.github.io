import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

/** The end of a detail page: on to the other one, or to the download. */
export function NextPage({ of, href }: { of: "hub" | "mix"; href: string }) {
  const { t } = useTranslation();
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-28">
      <h2 className="max-w-3xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
        {t(`${of}.next.title`)}
      </h2>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={href}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 font-bold text-white transition-colors hover:bg-bright"
        >
          {t(`${of}.next.cta`)} <ArrowRight size={17} aria-hidden />
        </a>
        <a
          href="/#download"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-btn px-7 font-semibold hover:border-paper"
        >
          {t("home.download")} <ArrowDownToLine size={17} aria-hidden />
        </a>
      </div>
    </section>
  );
}
