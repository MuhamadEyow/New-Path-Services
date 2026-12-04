import { createFileRoute } from "@tanstack/react-router";
import { CategoryDetail } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/services/fgdm")({
  head: () => pageHead("Family Group Decision Making Facilitation"),
  component: Page,
});
function Page() {
  return <CategoryDetail category="fgdm" />;
}
