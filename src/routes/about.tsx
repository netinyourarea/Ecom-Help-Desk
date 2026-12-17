import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/resolvedesk/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Us | Ecom Help Desk" },
    { name: "description", content: "Ecom Help Desk is an independent online-shopping assistance service operated by Speed Sphere LLC." },
    { property: "og:title", content: "About Us | Ecom Help Desk" },
    { property: "og:description", content: "Learn who operates Ecom Help Desk and what the independent shopping-assistance service does." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return <LegalPage page="about" />;
}
