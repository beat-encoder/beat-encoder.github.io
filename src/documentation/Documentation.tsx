import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";
import { useScrollToHash } from "../hooks/useScrollToHash";
import { BlockView } from "./Blocks";
import enUS from "./content/en-US";
import ptBR from "./content/pt-BR";
import { DOC_GROUPS, DOC_SLUGS, type DocSlug, docPath } from "./pages";
import type { DocContent } from "./types";

const nameOf = (content: DocContent, slug: DocSlug) =>
  slug === "overview" ? content.ui.overview : content.pages[slug].title;

function PageList({ content, current }: { content: DocContent; current: DocSlug }) {
  return DOC_GROUPS.map(({ key, slugs }) => (
    <div key={key} className="mb-7 last:mb-0">
      <p className="px-3 text-sm font-bold text-paper">{content.groups[key]}</p>
      <ul className="mt-2 space-y-0.5">
        {slugs.map((slug) => (
          <li key={slug}>
            <a
              href={docPath(slug)}
              aria-current={slug === current ? "page" : undefined}
              className="block rounded-lg px-3 py-1.5 text-[15px] text-muted transition-colors hover:text-white aria-[current=page]:bg-rail aria-[current=page]:font-semibold aria-[current=page]:text-white"
            >
              {nameOf(content, slug)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  ));
}

/** One page of the documentation, with the list of all of them beside it. */
export default function Documentation({ slug }: { slug: DocSlug }) {
  const { i18n } = useTranslation();
  const content = i18n.language.startsWith("pt") ? ptBR : enUS;
  const { ui } = content;
  const page = content.pages[slug];
  const at = DOC_SLUGS.indexOf(slug);
  const previous = DOC_SLUGS[at - 1];
  const next = DOC_SLUGS[at + 1];
  useScrollToHash();

  useEffect(() => {
    document.title =
      slug === "overview"
        ? `${ui.name} — Beat Encoder Utilities`
        : `${page.title} — ${ui.name} — Beat Encoder Utilities`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.summary);
  }, [slug, page, ui]);

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <Nav />
      <div className="mx-auto w-full max-w-6xl flex-1 px-5 pb-24 pt-24 md:px-8 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:pt-32">
        <details className="group mb-8 rounded-xl border border-line bg-coal lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
            {ui.pages}
            <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
          </summary>
          <nav aria-label={ui.name} className="border-t border-line px-1 py-4">
            <PageList content={content} current={slug} />
          </nav>
        </details>
        <nav
          aria-label={ui.name}
          className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] self-start overflow-y-auto pb-6 lg:block"
        >
          <PageList content={content} current={slug} />
        </nav>

        <main className="min-w-0 max-w-3xl">
          <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">{page.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-fog">{page.summary}</p>

          {slug !== "overview" && page.sections.length > 1 && (
            <nav aria-label={ui.onThisPage} className="mt-8 border-l border-pill pl-5">
              <p className="text-sm font-bold">{ui.onThisPage}</p>
              <ul className="mt-2 space-y-1.5">
                {page.sections.map(({ id, title }) => (
                  <li key={id}>
                    <a className="text-[15px] text-muted hover:text-white" href={`#${id}`}>
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {page.sections.map(({ id, title, pro, blocks }) => (
            <section key={id} id={id} className="mt-14 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight">
                {title}
                {pro && (
                  <span className="ml-3 inline-block rounded-full border border-accent px-2.5 py-0.5 align-middle text-xs font-bold tracking-normal text-bright">
                    {ui.pro}
                  </span>
                )}
              </h2>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-fog">
                {blocks.map((block, i) => (
                  <BlockView key={i} block={block} content={content} />
                ))}
              </div>
            </section>
          ))}

          <div className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
            {previous && (
              <a href={docPath(previous)} className="rounded-xl border border-line p-4 transition-colors hover:border-btn">
                <span className="flex items-center gap-1.5 text-sm text-muted">
                  <ArrowLeft size={15} aria-hidden /> {ui.previous}
                </span>
                <span className="mt-1 block font-bold">{nameOf(content, previous)}</span>
              </a>
            )}
            {next && (
              <a
                href={docPath(next)}
                className="rounded-xl border border-line p-4 text-right transition-colors hover:border-btn sm:col-start-2"
              >
                <span className="flex items-center justify-end gap-1.5 text-sm text-muted">
                  {ui.next} <ArrowRight size={15} aria-hidden />
                </span>
                <span className="mt-1 block font-bold">{nameOf(content, next)}</span>
              </a>
            )}
          </div>
          <p className="mt-8 text-sm text-muted">
            {ui.help}{" "}
            <a className="text-bright hover:text-white" href="mailto:beat.encoder@gmail.com">
              {ui.helpLink}
            </a>
          </p>
        </main>
      </div>
      <Footer />
    </div>
  );
}
