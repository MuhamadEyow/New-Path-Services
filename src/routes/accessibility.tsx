import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/accessibility")({
  head: () => pageHead("Accessibility"),
  component: Page,
});
function Page() {
  return <PolicyPage accessibility={true} />;
}
