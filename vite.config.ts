import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Connect, defineConfig, loadEnv, type Plugin } from "vite";
import { DOC_SLUGS, docPath } from "./src/documentation/pages.ts";
import { readPaddleEnv } from "./src/paddle/env.ts";

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// GitHub Pages redirects /pricing to /pricing/; Vite's dev and preview servers
// serve the landing page instead, so redirect there too.
const PAGES = [
  ...["track-hub", "mix-studio", "pricing", "renew", "welcome", "terms", "privacy", "refunds"].map((name) => `/${name}`),
  ...DOC_SLUGS.map((slug) => docPath(slug).slice(0, -1)),
];
const redirectToSlash: Connect.NextHandleFunction = (req, res, next) => {
  const [path, query] = (req.url ?? "").split("?");
  if (!PAGES.includes(path)) return next();
  res.writeHead(301, { Location: `${path}/${query ? `?${query}` : ""}` });
  res.end();
};

const trailingSlash: Plugin = {
  name: "trailing-slash",
  configureServer: (server) => {
    server.middlewares.use(redirectToSlash);
  },
  configurePreviewServer: (server) => {
    server.middlewares.use(redirectToSlash);
  },
};

export default defineConfig(({ mode, isPreview }) => {
  // Fail loudly rather than build against an unknown Paddle account.
  if (!isPreview) readPaddleEnv(loadEnv(mode, page("."), "VITE_"));

  return {
    plugins: [react(), tailwindcss(), trailingSlash],
    base: "/",
    server: {
      host: true,
    },
    // Static entry points: one HTML file per page (no client router).
    build: {
      rollupOptions: {
        input: {
          main: page("index.html"),
          trackHub: page("track-hub/index.html"),
          mixStudio: page("mix-studio/index.html"),
          pricing: page("pricing/index.html"),
          renew: page("renew/index.html"),
          welcome: page("welcome/index.html"),
          terms: page("terms/index.html"),
          privacy: page("privacy/index.html"),
          refunds: page("refunds/index.html"),
          ...Object.fromEntries(
            DOC_SLUGS.map((slug) => [`documentation-${slug}`, page(`.${docPath(slug)}index.html`)]),
          ),
        },
      },
    },
  };
});
