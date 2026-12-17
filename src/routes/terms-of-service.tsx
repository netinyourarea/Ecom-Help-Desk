import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/resolvedesk/site";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({ meta: [
    { title: "Terms and Conditions | Ecom Help Desk" },
    { name: "description", content: "Review the terms for using Ecom Help Desk’s independent online shopping assistance and planning tools." },
    { property: "og:title", content: "Terms and Conditions | Ecom Help Desk" },
    { property: "og:description", content: "Understand the scope and limitations of Ecom Help Desk’s independent shopping assistance service." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage page="terms-of-service" />;
}