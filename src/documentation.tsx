import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Documentation from "./documentation/Documentation";
import { DOC_SLUGS, docPath } from "./documentation/pages";
import "./i18n";
import "./index.css";

// Every documentation page has its own HTML file and shares this entry.
const slug = DOC_SLUGS.find((s) => docPath(s) === window.location.pathname) ?? "overview";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Documentation slug={slug} />
  </StrictMode>,
);
