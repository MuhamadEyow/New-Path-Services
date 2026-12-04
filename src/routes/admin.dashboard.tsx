import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard } from "@/components/admin/dashboard";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/admin/dashboard")({
  head: () => pageHead("Demo Admin Dashboard"),
  component: AdminDashboard,
});
