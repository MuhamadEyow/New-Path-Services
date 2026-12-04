import { createFileRoute } from "@tanstack/react-router";
import { AdminSettings } from "@/components/admin/settings";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/admin/settings")({
  head: () => pageHead("Demo Website Settings"),
  component: AdminSettings,
});
