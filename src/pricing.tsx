import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./i18n";
import "./index.css";
import Pricing from "./pages/Pricing";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Pricing />
  </StrictMode>,
);
