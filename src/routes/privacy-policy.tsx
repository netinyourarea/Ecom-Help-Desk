import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/resolvedesk/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [
    { title: "Privacy Policy | Ecom Help Desk" },
    { name: "description", content: "Learn how Ecom Help Desk handles information when you use our independent shopping guidance website and tools." },
    { property: "og:title", content: "Privacy Policy | Ecom Help Desk" },
    { property: "og:description", content: "Ecom Help Desk privacy information for website visitors and customers seeking independent shopping guidance." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return <LegalPage page="privacy-policy" />;
}