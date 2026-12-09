import { CrudPage } from "@/components/shared/CrudPage";
import CreateDoctorModal from "@/pages/Doctors/CreateDoctorModal";
import EditDoctorModal from "@/pages/Doctors/EditDoctorModal";

export default function DoctorsPage() {
  return (
    <CrudPage
      CreateModal={CreateDoctorModal}
      EditModal={EditDoctorModal}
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
  );
}
