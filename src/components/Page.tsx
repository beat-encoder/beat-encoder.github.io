import { type ReactNode, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useScrollToHash } from "../hooks/useScrollToHash";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

/** The frame of a page: header, footer, title and description. */
export function Page({ meta, children }: { meta: string; children: ReactNode }) {
  const { t, i18n } = useTranslation();
  useScrollToHash();

  useEffect(() => {
    document.title = t(`${meta}.title`);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t(`${meta}.description`));
  }, [t, i18n.language, meta]);

  return (
    <div className="min-h-screen bg-ink text-paper">
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
