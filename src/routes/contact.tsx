import { createFileRoute } from "@tanstack/react-router";
import { ContactInquiryPage } from "@/components/forms/contact-inquiry";
import { pageHead } from "@/data/content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact New Path Services",
      "Contact New Path Services in Burnsville, Minnesota. Phone 651-403-1320.",
    ),
  component: ContactInquiryPage,
});
