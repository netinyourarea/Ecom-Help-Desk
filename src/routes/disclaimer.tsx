import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/resolvedesk/site";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({ meta: [
    { title: "Shopping Disclaimer | Ecom Help Desk" },
    { name: "description", content: "Read the boundaries of Ecom Help Desk’s independent informational shopping guidance service." },
    { property: "og:title", content: "Shopping Disclaimer | Ecom Help Desk" },
    { property: "og:description", content: "Ecom Help Desk is independent and cannot access retailer systems, issue refunds, or guarantee outcomes." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return <LegalPage page="disclaimer" />;
}