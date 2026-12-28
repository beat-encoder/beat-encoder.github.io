import { X } from "lucide-react";
import { useRef } from "react";
import { docPath } from "./pages";
import { RichText } from "./RichText";
import type { Block, DocContent, DocImage } from "./types";

function Callout({ label, text, tone }: { label: string; text: string; tone: string }) {
  return (
    <aside className={`rounded-xl border-l-4 bg-soot px-5 py-4 ${tone}`}>
      <p className="text-sm font-bold text-paper">{label}</p>
      <p className="mt-1">
        <RichText text={text} />
      </p>
    </aside>
  );
}

/** A picture that zooms in over the page when it is chosen. */
function Figure({ image, ui }: { image: DocImage; ui: DocContent["ui"] }) {
  const { src, width, height, alt, caption } = image;
  const zoomed = useRef<HTMLDialogElement>(null);
  return (
    <figure>
      <button
        type="button"
        aria-haspopup="dialog"
        title={ui.zoom}
        onClick={() => {
          // index.css keeps this space while the page can't scroll, or it would jump.
          const root = document.documentElement;
          root.style.setProperty("--scrollbar", `${window.innerWidth - root.clientWidth}px`);
          zoomed.current?.showModal();
        }}
        className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-coal transition-colors hover:border-btn"
      >
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" className="h-auto w-full" />
      </button>
      <figcaption className="mt-2.5 text-sm leading-relaxed text-muted">
        <RichText text={caption} />
      </figcaption>
      {/* A click closes it, and so does Esc. On a phone a tap on the picture doesn't: there it is scrolled. */}
      <dialog
        ref={zoomed}
        aria-label={ui.zoom}
        onClick={(e) => {
          if (e.target instanceof HTMLImageElement && !window.matchMedia("(min-width: 48rem)").matches) return;
          zoomed.current?.close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out overflow-auto overscroll-contain bg-transparent backdrop:bg-black/85"
      >
        <button
          type="button"
          aria-label={ui.close}
          className="fixed right-4 top-4 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-soot text-paper hover:border-btn"
        >
          <X size={20} aria-hidden />
        </button>
        {/* On a phone it is wider than the screen, to be read by scrolling. */}
        <div className="grid min-h-full w-max min-w-full place-items-center p-4">
          <img
            src={src}
            width={width}
            height={height}
            alt={alt}
            loading="lazy"
            className="h-auto w-[56rem] max-w-none cursor-auto rounded-xl md:cursor-zoom-out md:max-h-[calc(100dvh-2rem)] md:w-auto md:max-w-[calc(100vw-2rem)]"
          />
        </div>
      </dialog>
    </figure>
  );
}

export function BlockView({ block, content }: { block: Block; content: DocContent }) {
  if (typeof block === "string")
    return (
      <p>
        <RichText text={block} />
      </p>
    );

  if ("steps" in block)
    return (
      <ol className="space-y-4">
        {block.steps.map((step, i) => (
          <li key={step} className="flex gap-4">
            <span
              aria-hidden
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-rail text-sm font-bold text-paper"
            >
              {i + 1}
            </span>
            <span className="min-w-0 pt-0.5">
              <RichText text={step} />
            </span>
          </li>
        ))}
      </ol>
    );

  if ("list" in block)
    return (
      <ul className="list-disc space-y-2.5 pl-5 marker:text-dim">
        {block.list.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );

  if ("note" in block)
    return <Callout label={content.ui.note} text={block.note} tone="border-accent" />;

  if ("warning" in block)
    return <Callout label={content.ui.warning} text={block.warning} tone="border-ember" />;

  if ("cards" in block)
    return (
      <ul className="grid gap-3 sm:grid-cols-2">
        {block.cards.map((slug) => (
          <li key={slug}>
            <a
              href={docPath(slug)}
              className="block h-full rounded-xl border border-line bg-coal p-5 transition-colors hover:border-btn hover:bg-soot"
            >
              <span className="block font-bold text-paper">{content.pages[slug].title}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                {content.pages[slug].summary}
              </span>
            </a>
          </li>
        ))}
      </ul>
    );

  if ("image" in block) return <Figure image={block.image} ui={content.ui} />;

  const { head, rows } = block.table;
  return (
    // Focusable, so that a wide table can be scrolled with the keyboard too.
    <div tabIndex={0} role="group" className="overflow-x-auto rounded-xl border border-line">
      <table className={`w-full text-left text-sm leading-relaxed ${head.length > 2 ? "min-w-[34rem]" : ""}`}>
        <thead className="bg-soot text-paper">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row[0]} className="align-top">
              {row.map((cell, i) => (
                <td key={i} className="px-4 py-3 first:w-[38%]">
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
