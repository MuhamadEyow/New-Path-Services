import { createFileRoute } from "@tanstack/react-router";
import { CategoryDetail } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/services/case-management")({
  head: () => pageHead("Waivered Case Management"),
  component: Page,
});
function Page() {
  return <CategoryDetail category="case-management" />;
}
