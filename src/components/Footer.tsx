import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-5 py-8 md:px-8">
        <span className="flex items-center gap-2.5">
          <img src="/app-icon.png" alt="" className="h-6 w-6 rounded-md" />
          <span className="text-sm font-bold">Beat Encoder Utilities</span>
        </span>
        <span className="font-mono text-[11px] text-dim">
          {t("closing.footerTag")}
        </span>
        <span className="ml-auto flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <a className="hover:text-white" href="/track-hub/">
            {t("nav.trackHub")}
          </a>
          <a className="hover:text-white" href="/mix-studio/">
            {t("nav.mixStudio")}
          </a>
          <a className="hover:text-white" href="/pricing/">
            {t("nav.pricing")}
          </a>
          <a className="hover:text-white" href="/documentation/">
            {t("nav.documentation")}
          </a>
          <a className="hover:text-white" href="/#download">
            {t("closing.footerDownload")}
          </a>
          <a className="hover:text-white" href="/terms/">
            {t("legal.nav.terms")}
          </a>
          <a className="hover:text-white" href="/privacy/">
            {t("legal.nav.privacy")}
          </a>
          <a className="hover:text-white" href="/refunds/">
            {t("legal.nav.refunds")}
          </a>
          <a className="hover:text-white" href="mailto:beat.encoder@gmail.com">
            {t("legal.contactLabel")}
          </a>
          <a
            className="hover:text-white"
            href="https://github.com/beat-encoder"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </span>
      </div>
    </footer>
  );
}
