import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/services/245d-waivered-services")({
  head: () => pageHead("245D Waivered Services"),
  component: DirectoryPage,
});
