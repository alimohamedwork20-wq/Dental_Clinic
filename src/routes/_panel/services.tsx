import { createFileRoute } from "@tanstack/react-router";
import ServicesPage from "@/pages/Services/ServicesPage";

export const Route = createFileRoute("/_panel/services")({
  head: () => ({
    meta: [
      { title: "الخدمات والأسعار | عيادة الابتسامة" },
      { name: "description", content: "إدارة خدمات العيادة وأسعارها ومدة كل خدمة." },
      { property: "og:title", content: "الخدمات والأسعار | عيادة الابتسامة" },
      { property: "og:description", content: "قائمة خدمات طب الأسنان مع الأسعار." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ServicesPage,
});
