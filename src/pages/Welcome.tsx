import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BrandText } from "../components/BrandText";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";

/** Where Paddle Checkout redirects after payment. Anyone can open it, so it grants nothing. */
export default function Welcome() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = t("welcome.metaTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("welcome.metaDescription"));
  }, [t, i18n.language]);

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <Nav />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-5 pb-24 pt-36 md:px-8">
          <p className="font-mono text-xs font-medium text-accent">{t("welcome.kicker")}</p>
          <h1 className="mt-4 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            {t("welcome.titleA")}
            <br />
            <span className="text-accent">{t("welcome.titleB")}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            <BrandText text={t("welcome.body")} />
          </p>
          <a
            href="/#download"
            className="mt-8 inline-block rounded-full bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-bright"
          >
            {t("welcome.download")}
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
