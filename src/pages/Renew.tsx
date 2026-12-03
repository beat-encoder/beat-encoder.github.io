import { Info } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";

/**
 * Landing spot for the app's renew link. Deliberately not in the navigation:
 * renewals are not sold in the current version.
 */
export default function Renew() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = t("renew.metaTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("renew.metaDescription"));
  }, [t, i18n.language]);

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <Nav />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-5 pb-24 pt-36 md:px-8">
          <p className="font-mono text-xs font-medium text-accent">
            {t("renew.kicker")}
          </p>
          <h1 className="mt-4 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            {t("renew.titleA")}
            <br />
            <span className="text-accent">{t("renew.titleB")}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            {t("renew.subtitle")}
          </p>
          <p className="mt-8 flex max-w-2xl gap-3 rounded-xl border border-edge bg-coal p-4 text-sm leading-relaxed text-fog">
            <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <strong className="block font-bold text-white">
                {t("renew.keepTitle")}
              </strong>
              {t("renew.keep")}
            </span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/#download"
              className="rounded-full bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-bright"
            >
              {t("renew.download")}
            </a>
            <a
              href="/pricing/"
              className="rounded-full bg-paper px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-bone"
            >
              {t("renew.pricing")}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
