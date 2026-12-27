import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./i18n";
import "./index.css";
import TrackHub from "./pages/TrackHub";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TrackHub />
  </StrictMode>,
);
