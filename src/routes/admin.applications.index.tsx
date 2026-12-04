import { createFileRoute } from "@tanstack/react-router";
import { RecordsPage } from "@/components/admin/records";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/admin/applications/")({
  head: () => pageHead("Demo Applications"),
  component: Page,
});
function Page() {
  return <RecordsPage kind="applications" />;
}
