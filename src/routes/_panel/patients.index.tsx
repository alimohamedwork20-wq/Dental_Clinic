import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Patients/PatientsPage";

export const Route = createFileRoute("/_panel/patients/")({
  head: () => ({
    meta: [
      { title: "سجلات المرضى | عيادة الابتسامة" },
      { name: "description", content: "قائمة المرضى وملفاتهم الطبية المبسطة." },
      { property: "og:title", content: "سجلات المرضى | عيادة الابتسامة" },
      { property: "og:description", content: "قائمة المرضى وملفاتهم الطبية المبسطة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});
