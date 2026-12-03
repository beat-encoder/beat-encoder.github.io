import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Connect, defineConfig, type Plugin } from "vite";

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// GitHub Pages redirects /pricing to /pricing/; Vite's dev and preview servers
// serve the landing page instead, so redirect there too.
const redirectToSlash: Connect.NextHandleFunction = (req, res, next) => {
  const [path, query] = (req.url ?? "").split("?");
  if (path !== "/pricing" && path !== "/renew") return next();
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

export default defineConfig({
  plugins: [react(), tailwindcss(), trailingSlash],
  base: "/",
  server: {
    host: true,
  },
  // Static entry points: the landing page, /pricing/ and /renew/ (no client router).
  build: {
    rollupOptions: {
      input: {
        main: page("index.html"),
        pricing: page("pricing/index.html"),
        renew: page("renew/index.html"),
      },
    },
  },
});
