import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ContactInquiryPage } from "@/components/forms/contact-inquiry";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/service-inquiry")({
  validateSearch: z.object({ service: z.string().optional().default("") }),
  head: () => pageHead("Get Support — Service Inquiry"),
  component: Page,
});
function Page() {
  const { service } = Route.useSearch();
  return <ContactInquiryPage inquiry selectedService={service} />;
}
