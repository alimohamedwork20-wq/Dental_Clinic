import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { CrudPage } from "@/components/shared/CrudPage";
import { SourceBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { triggerWebhook } from "@/lib/webhooks";

export const Route = createFileRoute("/_panel/patients/")({
  head: () => ({
    meta: [
      { title: "سجلات المرضى | عيادة الابتسامة" },
      { name: "description", content: "قائمة المرضى وملفاتهم الطبية المبسطة." },
      { property: "og:title", content: "سجلات المرضى | عيادة الابتسامة" },
      { property: "og:description", content: "إدارة ملفات مرضى العيادة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Patients,
});

export const patientFields = [
  { name: "full_name", label: "الاسم الكامل", required: true },
  { name: "phone", label: "رقم الجوال", type: "tel" as const, required: true },
  { name: "email", label: "البريد الإلكتروني", type: "email" as const },
  { name: "gender", label: "الجنس", type: "select" as const, options: [{ value: "ذكر", label: "ذكر" }, { value: "أنثى", label: "أنثى" }] },
  { name: "birth_date", label: "تاريخ الميلاد", type: "date" as const },
  { name: "address", label: "العنوان" },
  { name: "medical_notes", label: "ملاحظات طبية (حساسية، أمراض مزمنة...)", type: "textarea" as const },
];

function Patients() {
  return (
    <CrudPage
      title="سجلات المرضى"
      subtitle="ملفات مبسطة لكل مريض"
      table="patients"
      addLabel="إضافة مريض"
      searchKeys={["full_name", "phone"]}
      defaults={{ source: "staff" }}
      fields={patientFields}
      onSaved={(row, isNew) => isNew && triggerWebhook("patient.created", row)}
      columns={[
        { label: "الاسم", render: (r) => <span className="font-medium">{r.full_name}</span> },
        { label: "الجوال", render: (r) => <span dir="ltr">{r.phone}</span> },
        { label: "الجنس", render: (r) => r.gender ?? "—" },
        { label: "ملاحظات", render: (r) => <span className="text-destructive text-xs">{r.medical_notes}</span> },
        { label: "المصدر", render: (r) => <SourceBadge source={r.source ?? "staff"} /> },
      ]}
      extraActions={(r) => (
        <Button asChild size="icon" variant="ghost" aria-label="الملف">
          <Link to="/patients/$id" params={{ id: r.id }}><FileText className="h-4 w-4 text-primary" /></Link>
        </Button>
      )}
    />
  );
}
