import { createFileRoute, notFound } from "@tanstack/react-router";
import { IndividualServicePage, NotFoundPage } from "@/components/site/pages";
import { pageHead, services } from "@/data/content";
export const Route = createFileRoute("/services/245d/$slug")({
  beforeLoad: ({ params }) => {
    if (!services.some((item) => item.slug === params.slug)) throw notFound();
  },
  head: ({ params }) =>
    pageHead(services.find((item) => item.slug === params.slug)?.name ?? "Service Unavailable"),
  component: Page,
  notFoundComponent: NotFoundPage,
});
function Page() {
  const { slug } = Route.useParams();
  return <IndividualServicePage slug={slug} />;
}
