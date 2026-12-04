import { createFileRoute } from "@tanstack/react-router";
import { RecordDetail } from "@/components/admin/records";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/admin/applications/$id")({
  head: ({ params }) => pageHead(`Demo Applications Record ${params.id}`),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  return <RecordDetail kind="applications" id={id} />;
}
