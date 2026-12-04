import { createFileRoute } from "@tanstack/react-router";
import { CareersPage } from "@/components/site/pages";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/careers/")({
  head: () => pageHead("Careers & Employment Applications"),
  component: CareersPage,
});
