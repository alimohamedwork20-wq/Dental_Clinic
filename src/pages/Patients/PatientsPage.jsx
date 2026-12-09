import { FileText } from "lucide-react";
import { CrudPage } from "@/components/shared/CrudPage";
import { Button } from "@/components/ui/button";
import CreatePatientModal from "@/pages/Patients/CreatePatientModal";
import EditPatientModal from "@/pages/Patients/EditPatientModal";
import AppLink from "@/components/AppLink";

export const patientFields = [
  { name: "full_name", label: "الاسم الكامل", required: true },
  { name: "phone", label: "رقم الجوال", type: "tel", required: true },
  { name: "email", label: "البريد الإلكتروني", type: "email" },
  { name: "gender", label: "الجنس", type: "select", options: [{ value: "ذكر", label: "ذكر" }, { value: "أنثى", label: "أنثى" }] },
  { name: "birth_date", label: "تاريخ الميلاد", type: "date" },
  { name: "address", label: "العنوان" },
  { name: "medical_notes", label: "ملاحظات طبية (حساسية، أمراض مزمنة...)", type: "textarea" },
];

export default function PatientsPage() {
  return (
    <CrudPage
      CreateModal={CreatePatientModal}
      EditModal={EditPatientModal}
      title="سجلات المرضى"
      subtitle="ملفات مبسطة لكل مريض"
      table="patients"
      addLabel="إضافة مريض"
      searchKeys={["full_name", "phone"]}
      fields={patientFields}
      columns={[
        { label: "الاسم", render: (r) => <span className="font-medium">{r.full_name}</span> },
        { label: "الجوال", render: (r) => <span dir="ltr">{r.phone}</span> },
        { label: "الجنس", render: (r) => r.gender ?? "—" },
        { label: "ملاحظات", render: (r) => <span className="text-destructive text-xs">{r.medical_notes}</span> },
      ]}
      extraActions={(r) => (
        <Button asChild size="icon" variant="ghost" aria-label="الملف">
          <AppLink to="/patients/$id" params={{ id: r.id }}><FileText className="h-4 w-4 text-primary" /></AppLink>
        </Button>
      )}
    />
  );
}
