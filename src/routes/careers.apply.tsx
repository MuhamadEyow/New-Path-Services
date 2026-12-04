import { createFileRoute } from "@tanstack/react-router";
import { EmploymentApplication } from "@/components/forms/application";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/careers/apply")({
  head: () => pageHead("Employment Application"),
  component: EmploymentApplication,
});
