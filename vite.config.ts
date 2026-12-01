import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  server: {
    host: true,
  },
  // Two static entry points: the landing page and /pricing/ (no client router).
  build: {
    rollupOptions: {
      input: {
        main: page("index.html"),
        pricing: page("pricing/index.html"),
      },
    },
  },
});
