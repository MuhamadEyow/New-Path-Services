import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us"),
  component: AboutPage,
});
