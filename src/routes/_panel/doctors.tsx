import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Doctors/DoctorsPage";

export const Route = createFileRoute("/_panel/doctors")({
  head: () => ({
    meta: [
      { title: "الأطباء | عيادة الابتسامة" },
      { name: "description", content: "إدارة أطباء العيادة وتخصصاتهم." },
      { property: "og:title", content: "الأطباء | عيادة الابتسامة" },
      { property: "og:description", content: "إدارة أطباء العيادة وتخصصاتهم." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});
