import { Page } from "./components/Page";
import { Closing } from "./sections/Closing";
import { Doors } from "./sections/Doors";
import { Hero } from "./sections/Hero";
import { Safe } from "./sections/Safe";

// Sections that were here before Track Hub had its own page.
if (["#spectrum", "#grading"].includes(window.location.hash))
  window.location.replace(`/track-hub/${window.location.hash}`);

export default function App() {
  return (
    <Page meta="meta">
      <Hero />
      <Doors />
      <Safe />
      <Closing />
    </Page>
  );
}
