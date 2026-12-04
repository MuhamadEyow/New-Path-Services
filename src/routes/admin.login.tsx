import { createFileRoute } from "@tanstack/react-router";
import { AdminLogin } from "@/components/admin/login";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/admin/login")({
  head: () => pageHead("Demo Admin Sign In"),
  component: AdminLogin,
});
