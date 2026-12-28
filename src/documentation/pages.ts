/**
 * The pages of the documentation, in reading order: the sidebar, the previous
 * and next links, the Vite entries and the dev server's redirects all follow
 * this list. The overview is /documentation/ itself; every other page is
 * /documentation/<slug>/. No imports here: vite.config.ts reads this file too.
 */
export const DOC_GROUPS = [
  { key: "start", slugs: ["overview", "install", "first-steps"] },
  {
    key: "tracks",
    slugs: [
      "track-hub",
      "library-organizer",
      "tag-fixer",
      "spectrum-quality",
      "track-sections",
      "volume-normalizer",
    ],
  },
  {
    key: "mix",
    slugs: ["playlists", "next-track", "transitions", "sync", "export-m3u8"],
  },
  { key: "reference", slugs: ["search", "settings", "plans", "troubleshooting"] },
] as const;

export type DocGroup = (typeof DOC_GROUPS)[number]["key"];
export type DocSlug = (typeof DOC_GROUPS)[number]["slugs"][number];

export const DOC_SLUGS: DocSlug[] = DOC_GROUPS.flatMap((group) => [...group.slugs]);

export const docPath = (slug: DocSlug) =>
  slug === "overview" ? "/documentation/" : `/documentation/${slug}/`;
