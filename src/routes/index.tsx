import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Landing/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "عيادة الابتسامة | نظام إدارة عيادة الأسنان" },
      { name: "description", content: "حجز المواعيد وملفات المرضى والخدمات في نظام عربي بسيط." },
      { property: "og:title", content: "عيادة الابتسامة | نظام إدارة عيادة الأسنان" },
      { property: "og:description", content: "حجز المواعيد وملفات المرضى والخدمات في نظام عربي بسيط." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});
