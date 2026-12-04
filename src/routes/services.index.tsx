import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/services/")({
  head: () => pageHead("Our Services"),
  component: ServicesPage,
});
