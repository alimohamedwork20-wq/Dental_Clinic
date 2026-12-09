import { createFileRoute } from "@tanstack/react-router";
import PatientFilePage from "@/pages/Patients/PatientFilePage";

export const Route = createFileRoute("/_panel/patients/$id")({
  head: () => ({
    meta: [
      { title: "ملف المريض | عيادة الابتسامة" },
      { name: "description", content: "الملف الطبي للمريض: البيانات والمواعيد والزيارات." },
      { property: "og:title", content: "ملف المريض | عيادة الابتسامة" },
      { property: "og:description", content: "الملف الطبي للمريض." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PatientFileRoute,
});

function PatientFileRoute() {
  const { id } = Route.useParams();
  return <PatientFilePage id={id} />;
}
