import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BrandText } from "../components/BrandText";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";

export type LegalDoc = "terms" | "privacy" | "refunds";

interface Section {
  heading: string;
  body: string[];
}

/** Terms, privacy and refund pages. Their text is the `legal.*` block in the locale files. */
export default function Legal({ doc }: { doc: LegalDoc }) {
  const { t, i18n } = useTranslation();
  const sections = t(`legal.${doc}.sections`, { returnObjects: true }) as Section[];

  useEffect(() => {
    document.title = t(`legal.${doc}.metaTitle`);
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t(`legal.${doc}.metaDescription`));
  }, [doc, t, i18n.language]);

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <Nav />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:px-8">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{t(`legal.${doc}.title`)}</h1>
          <p className="mt-3 font-mono text-xs text-faint">{t("legal.updated")}</p>
          <p className="mt-6 text-[15px] leading-relaxed text-fog">
            <BrandText text={t(`legal.${doc}.intro`)} />
          </p>
          {sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-lg font-bold">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-muted">
                  <BrandText text={paragraph} />
                </p>
              ))}
            </section>
          ))}
          <p className="mt-12 text-sm text-muted">
            {t("legal.contactLabel")}:{" "}
            <a className="text-accent hover:text-white" href="mailto:beat.encoder@gmail.com">
              beat.encoder@gmail.com
            </a>
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
