import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./i18n";
import "./index.css";
import MixStudio from "./pages/MixStudio";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MixStudio />
  </StrictMode>,
);
