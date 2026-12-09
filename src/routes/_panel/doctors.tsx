import { createFileRoute } from "@tanstack/react-router";
import { CrudPage } from "@/components/shared/CrudPage";

export const Route = createFileRoute("/_panel/doctors")({
  head: () => ({
    meta: [
      { title: "الأطباء | عيادة الابتسامة" },
      { name: "description", content: "إدارة أطباء العيادة وتخصصاتهم." },
      { property: "og:title", content: "الأطباء | عيادة الابتسامة" },
      { property: "og:description", content: "قائمة أطباء العيادة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <CrudPage
      title="الأطباء"
      table="doctors"
      addLabel="إضافة طبيب"
      defaults={{ active: true }}
      fields={[
        { name: "name", label: "اسم الطبيب", required: true },
        { name: "specialty", label: "التخصص" },
        { name: "phone", label: "الجوال", type: "tel" },
        { name: "active", label: "نشط", type: "switch" },
      ]}
      columns={[
        { label: "الاسم", render: (r) => <span className="font-medium">{r.name}</span> },
        { label: "التخصص", render: (r) => r.specialty },
        { label: "الجوال", render: (r) => <span dir="ltr">{r.phone}</span> },
        { label: "الحالة", render: (r) => (r.active ? "نشط" : "غير نشط") },
      ]}
    />
  ),
});
