import type { DocGroup, DocSlug } from "./pages";

/**
 * A piece of a page. Text takes three marks: **a name from the app's screen**,
 * `something to type` and [a link](/documentation/sync/).
 */
export type Block =
  | string
  | { steps: string[] }
  | { list: string[] }
  | { note: string }
  | { warning: string }
  | { table: { head: string[]; rows: string[][] } }
  | { cards: DocSlug[] }
  | { image: DocImage };

/** A picture of the app, in the language of the page. */
export interface DocImage {
  /** The imported file, from `images/<language>/`. */
  src: string;
  /** The file's own size in pixels, so that the page doesn't jump as it loads. */
  width: number;
  height: number;
  /** What the picture shows, for who can't see it. */
  alt: string;
  caption: string;
}

export interface Section {
  /** The anchor: the same in every language, so a link survives a switch. */
  id: string;
  title: string;
  /** Part of the Pro plan. */
  pro?: true;
  blocks: Block[];
}

export interface DocPage {
  title: string;
  /** The line under the title, on the cards and in the page's description. */
  summary: string;
  sections: Section[];
}

export interface DocContent {
  ui: {
    /** The name of the whole documentation, in titles. */
    name: string;
    /** What the first page is called in the list of pages. */
    overview: string;
    pages: string;
    onThisPage: string;
    previous: string;
    next: string;
    pro: string;
    note: string;
    warning: string;
    help: string;
    helpLink: string;
    /** What choosing a picture does. */
    zoom: string;
    close: string;
  };
  groups: Record<DocGroup, string>;
  pages: Record<DocSlug, DocPage>;
}
