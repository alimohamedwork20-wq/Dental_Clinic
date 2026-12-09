import { createFileRoute } from "@tanstack/react-router";
import VisitsPage from "@/pages/Visits/VisitsPage";

export const Route = createFileRoute("/_panel/visits")({
  head: () => ({
    meta: [
      { title: "سجل الزيارات | عيادة الابتسامة" },
      { name: "description", content: "تدوين ومتابعة زيارات المرضى والتشخيص والعلاج." },
      { property: "og:title", content: "سجل الزيارات | عيادة الابتسامة" },
      { property: "og:description", content: "متابعة زيارات المرضى." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VisitsPage,
});
