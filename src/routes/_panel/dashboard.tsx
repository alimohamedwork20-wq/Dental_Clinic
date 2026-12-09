import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Dashboard/DashboardPage";

export const Route = createFileRoute("/_panel/dashboard")({
  head: () => ({
    meta: [
      { title: "لوحة التحكم | عيادة الابتسامة" },
      { name: "description", content: "نظرة عامة على مواعيد اليوم والمرضى والحجوزات." },
      { property: "og:title", content: "لوحة التحكم | عيادة الابتسامة" },
      { property: "og:description", content: "نظرة عامة على مواعيد اليوم والمرضى والحجوزات." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});
