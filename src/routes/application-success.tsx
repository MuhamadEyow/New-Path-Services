import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ApplicationSuccess } from "@/components/forms/application";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/application-success")({
  validateSearch: z.object({ reference: z.string().optional().default("") }),
  head: () => pageHead("Demo Application Completed"),
  component: Page,
});
function Page() {
  const { reference } = Route.useSearch();
  return <ApplicationSuccess reference={reference} />;
}
