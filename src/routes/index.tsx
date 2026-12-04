import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Person-Centered Disability Support",
      "New Path Services, LLC offers person-centered disability support and community services in Burnsville, Minnesota. Respect. Choice. Independence.",
    ),
  component: HomePage,
});
