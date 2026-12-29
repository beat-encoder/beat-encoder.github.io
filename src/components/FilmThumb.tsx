import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import homeEn from "../film/film-en-us.mp4";
import homePt from "../film/film-pt-br.mp4";
import mixEn from "../film/mix-studio-en-us.mp4";
import mixPt from "../film/mix-studio-pt-br.mp4";
import mixThumb from "../film/mix-studio-thumb.webp";
import homeThumb from "../film/thumb.webp";

const FILMS = {
  home: { en: homeEn, pt: homePt, thumb: homeThumb },
  mix: { en: mixEn, pt: mixPt, thumb: mixThumb },
};

/** A small picture that opens a page's 30-second film over it, in the page's language. The video is only fetched then. */
export function FilmThumb({ of }: { of: keyof typeof FILMS }) {
  const film = FILMS[of];
  const { t, i18n } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          // index.css keeps this space while the page can't scroll, or it would jump.
          const root = document.documentElement;
          root.style.setProperty("--scrollbar", `${window.innerWidth - root.clientWidth}px`);
          setOpen(true);
          dialog.current?.showModal();
        }}
        className="group flex cursor-pointer items-center gap-3.5 text-left"
      >
        <span className="relative block aspect-video w-32 shrink-0 overflow-hidden rounded-lg border border-line transition-colors group-hover:border-btn">
          <img src={film.thumb} alt="" width={480} height={270} className="h-full w-full object-cover" />
          <span className="absolute bottom-1.5 left-1.5 grid h-7 w-7 place-items-center rounded-full bg-paper text-black group-hover:bg-white">
            <Play size={13} fill="currentColor" className="translate-x-px" aria-hidden />
          </span>
        </span>
        <span>
          <span className="block font-bold">{t("home.film.play")}</span>
          <span className="mt-0.5 block text-sm text-muted">{t("home.film.length")}</span>
        </span>
      </button>
      {/* A click beside the film closes it, and so does Esc. */}
      <dialog
        ref={dialog}
        aria-label={t(`${of}.film.label`)}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (!(e.target instanceof HTMLVideoElement)) dialog.current?.close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent backdrop:bg-black/85"
      >
        <button
          type="button"
          aria-label={t("home.film.close")}
          className="fixed right-4 top-4 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-soot text-paper hover:border-btn"
        >
          <X size={20} aria-hidden />
        </button>
        <div className="grid h-full place-items-center p-4">
          {open && (
            <video
              src={i18n.language === "pt-BR" ? film.pt : film.en}
              className="aspect-video w-[min(100%,72rem,calc((100dvh-2rem)*16/9))] rounded-xl bg-black"
              controls
              autoPlay
              playsInline
            />
          )}
        </div>
      </dialog>
    </>
  );
}
