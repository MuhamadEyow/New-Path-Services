import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("Privacy Policy"),
  component: Page,
});
function Page() {
  return <PolicyPage accessibility={false} />;
}
