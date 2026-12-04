import { createFileRoute } from "@tanstack/react-router";
import { RecordDetail } from "@/components/admin/records";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/admin/messages/$id")({
  head: ({ params }) => pageHead(`Demo Messages Record ${params.id}`),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  return <RecordDetail kind="messages" id={id} />;
}
