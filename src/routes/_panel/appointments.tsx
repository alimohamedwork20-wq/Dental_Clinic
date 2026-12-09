import { createFileRoute } from "@tanstack/react-router";
import AppointmentsPage from "@/pages/Appointments/AppointmentsPage";

export const Route = createFileRoute("/_panel/appointments")({
  head: () => ({
    meta: [
      { title: "المواعيد والحجوزات | عيادة الابتسامة" },
      { name: "description", content: "جدول المواعيد والحجوزات منظم حسب التاريخ والوقت." },
      { property: "og:title", content: "المواعيد والحجوزات | عيادة الابتسامة" },
      { property: "og:description", content: "جدول حجوزات العيادة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppointmentsPage,
});
