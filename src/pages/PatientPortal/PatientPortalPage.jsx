import { useMemo, useState } from "react";
import { CalendarDays, Clock3, UserRound, Stethoscope, ClipboardList, Plus, ArrowUpLeft, Phone, Mail, MapPin, HeartPulse } from "lucide-react";
import { toast } from "sonner";
import { db, useTable } from "@/lib/mock-db";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { STATUS_LABELS, money } from "@/lib/labels";

const PATIENT_ID = "p1";
const TABS = [
  { id: "overview", label: "الرئيسية", icon: CalendarDays },
  { id: "appointments", label: "مواعيدي", icon: ClipboardList },
  { id: "book", label: "حجز موعد", icon: Plus },
  { id: "profile", label: "ملفي الشخصي", icon: UserRound },
];

const today = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
};

export default function PatientPortalPage() {
  const [tab, setTab] = useState("overview");
  const patients = useTable("patients");
  const doctors = useTable("doctors");
  const services = useTable("services");
  const appointments = useTable("appointments");
  const visits = useTable("visits");
  const patient = patients.find((p) => p.id === PATIENT_ID) ?? patients[0];
  const patientId = patient?.id ?? PATIENT_ID;
  const mine = useMemo(() => appointments.filter((a) => a.patient_id === patientId).sort((a, b) => (a.appointment_date + a.appointment_time).localeCompare(b.appointment_date + b.appointment_time)), [appointments, patientId]);
  const upcoming = mine.filter((a) => a.appointment_date >= today() && a.status !== "cancelled" && a.status !== "completed");
  const myVisits = visits.filter((v) => v.patient_id === patientId).sort((a, b) => b.visit_date.localeCompare(a.visit_date));
  const [form, setForm] = useState({ doctor_id: "", service_id: "", appointment_date: today(), appointment_time: "10:00", notes: "" });
  const [filter, setFilter] = useState("all");
  const doctorName = (id) => doctors.find((d) => d.id === id)?.name ?? "سيتم تحديد الطبيب";
  const serviceName = (id) => services.find((s) => s.id === id)?.name ?? "خدمة غير محددة";

  const book = () => {
    if (!form.service_id || !form.appointment_date || !form.appointment_time) {
      toast.error("اختر الخدمة والتاريخ والوقت أولاً");
      return;
    }
    if (form.appointment_date < today()) {
      toast.error("لا يمكن اختيار تاريخ سابق");
      return;
    }
    db.create("appointments", { patient_id: patientId, doctor_id: form.doctor_id || undefined, service_id: form.service_id, appointment_date: form.appointment_date, appointment_time: form.appointment_time, status: "pending", notes: form.notes });
    setForm({ doctor_id: "", service_id: "", appointment_date: today(), appointment_time: "10:00", notes: "" });
    setTab("appointments");
    toast.success("تم إرسال طلب الحجز، بانتظار تأكيد العيادة");
  };

  const visibleAppointments = mine.filter((a) => filter === "all" || a.status === filter);
  if (!patient) return <div className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">لا توجد بيانات مريض تجريبية لعرض البوابة.</div>;

  return (
    <div dir="rtl" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-primary">بوابة المريض</p>
          <h1 className="text-2xl font-bold">أهلاً، {patient.full_name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">تابع مواعيدك وخدماتك الطبية من مكان واحد.</p>
        </div>
        <Button onClick={() => setTab("book")}><Plus className="ml-2 h-4 w-4" /> احجز موعداً جديداً</Button>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border bg-card p-2">
        {TABS.map((item) => (
          <button key={item.id} onClick={() => setTab(item.id)} className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-colors ${tab === item.id ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
            <item.icon className="h-4 w-4" />{item.label}
          </button>
        ))}
      </div>

      {tab === "overview" && <>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat icon={CalendarDays} label="مواعيد قادمة" value={upcoming.length} tone="primary" />
          <Stat icon={Clock3} label="طلبات بانتظار التأكيد" value={mine.filter((a) => a.status === "pending").length} tone="warning" />
          <Stat icon={HeartPulse} label="الزيارات السابقة" value={myVisits.length} tone="success" />
          <Stat icon={ClipboardList} label="إجمالي الحجوزات" value={mine.length} tone="accent" />
        </div>
        <section className="rounded-2xl border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div><h2 className="text-lg font-semibold">أقرب موعد لك</h2><p className="text-sm text-muted-foreground">تفاصيل زيارتك القادمة</p></div>
            <Button variant="outline" size="sm" onClick={() => setTab("appointments")}>كل مواعيدي <ArrowUpLeft className="mr-1 h-4 w-4" /></Button>
          </div>
          {upcoming[0] ? <AppointmentCard appointment={upcoming[0]} doctor={doctorName(upcoming[0].doctor_id)} service={serviceName(upcoming[0].service_id)} /> : <Empty title="لا يوجد موعد قادم" detail="يمكنك حجز موعد جديد في أي وقت." action={() => setTab("book")} />}
        </section>
        <section className="rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">آخر الزيارات</h2>
          {myVisits.length ? <div className="divide-y">{myVisits.slice(0, 3).map((v) => <div key={v.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><p className="font-medium">{serviceName(v.service_id)}</p><p className="text-xs text-muted-foreground">{v.diagnosis || "لا يوجد تشخيص مسجل"} • {v.visit_date}</p></div><span className="font-semibold text-primary">{money(v.cost)}</span></div>)}</div> : <p className="py-5 text-center text-sm text-muted-foreground">لا توجد زيارات مسجلة حتى الآن.</p>}
        </section>
      </>}

      {tab === "appointments" && <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-bold">مواعيدي وحجوزاتي</h2><p className="text-sm text-muted-foreground">راجع حالة كل طلب حجز وتفاصيله.</p></div><select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 rounded-xl border bg-card px-3 text-sm"><option value="all">كل الحالات</option>{Object.entries(STATUS_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
        {visibleAppointments.length ? <div className="grid gap-3 lg:grid-cols-2">{visibleAppointments.map((a) => <AppointmentCard key={a.id} appointment={a} doctor={doctorName(a.doctor_id)} service={serviceName(a.service_id)} />)}</div> : <Empty title="لا توجد حجوزات هنا" detail="عندما تحجز موعداً سيظهر في هذه القائمة." action={() => setTab("book")} />}
      </section>}

      {tab === "book" && <section className="mx-auto max-w-3xl rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <div className="mb-6"><h2 className="text-xl font-bold">احجز موعدك</h2><p className="mt-1 text-sm text-muted-foreground">املأ البيانات التالية لإرسال طلب حجز للعيادة.</p></div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="الخدمة المطلوبة"><select value={form.service_id} onChange={(e) => setForm({ ...form, service_id: e.target.value })} className="h-11 w-full rounded-xl border bg-background px-3 text-sm"><option value="">اختر الخدمة</option>{services.filter((s) => s.active).map((s) => <option key={s.id} value={s.id}>{s.name} — {money(s.price)}</option>)}</select></Field>
          <Field label="الطبيب المفضل"><select value={form.doctor_id} onChange={(e) => setForm({ ...form, doctor_id: e.target.value })} className="h-11 w-full rounded-xl border bg-background px-3 text-sm"><option value="">أي طبيب متاح</option>{doctors.filter((d) => d.active).map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}</select></Field>
          <Field label="التاريخ"><Input type="date" min={today()} value={form.appointment_date} onChange={(e) => setForm({ ...form, appointment_date: e.target.value })} /></Field>
          <Field label="الوقت"><Input type="time" value={form.appointment_time} onChange={(e) => setForm({ ...form, appointment_time: e.target.value })} /></Field>
          <div className="sm:col-span-2"><Field label="ملاحظات إضافية"><textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="اكتب أي تفاصيل تساعدنا في تجهيز زيارتك..." className="w-full rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" /></Field></div>
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-2"><Button variant="outline" onClick={() => setTab("overview")}>إلغاء</Button><Button onClick={book}>إرسال طلب الحجز</Button></div>
      </section>}

      {tab === "profile" && <section className="max-w-3xl rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary"><UserRound className="h-7 w-7" /></div><div><h2 className="text-xl font-bold">{patient.full_name}</h2><p className="text-sm text-muted-foreground">الملف الشخصي للمريض</p></div></div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Info icon={Phone} label="رقم الهاتف" value={patient.phone} />
          <Info icon={Mail} label="البريد الإلكتروني" value={patient.email || "غير مسجل"} />
          <Info icon={UserRound} label="النوع" value={patient.gender || "غير محدد"} />
          <Info icon={CalendarDays} label="تاريخ الميلاد" value={patient.birth_date || "غير مسجل"} />
          <Info icon={MapPin} label="العنوان" value={patient.address || "غير مسجل"} />
          <Info icon={HeartPulse} label="ملاحظات طبية" value={patient.medical_notes || "لا توجد ملاحظات مسجلة"} />
        </div>
        <p className="mt-6 rounded-xl bg-secondary/60 p-3 text-xs leading-6 text-muted-foreground">هذه نسخة تجريبية للواجهة؛ تعديل البيانات الشخصية سيتم ربطه بخدمة الحساب والملف الشخصي عند توصيل الـ API.</p>
      </section>}
    </div>
  );
}

function Stat({ icon: Icon, label, value, tone }) {
  const styles = { primary: "bg-primary/10 text-primary", warning: "bg-warning/15 text-warning", success: "bg-success/15 text-success", accent: "bg-accent text-accent-foreground" };
  return <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm"><span className={`grid h-12 w-12 place-items-center rounded-xl ${styles[tone]}`}><Icon className="h-6 w-6" /></span><div><p className="text-2xl font-bold">{value}</p><p className="text-sm text-muted-foreground">{label}</p></div></div>;
}
function Field({ label, children }) { return <label className="block space-y-2 text-sm font-medium">{label}{children}</label>; }
function Info({ icon: Icon, label, value }) { return <div className="flex items-start gap-3"><span className="rounded-lg bg-secondary p-2 text-primary"><Icon className="h-4 w-4" /></span><div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-sm font-medium">{value}</p></div></div>; }
function AppointmentCard({ appointment: a, doctor, service }) {
  const date = new Date(a.appointment_date + "T00:00:00").toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return <div className="rounded-xl border p-4"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">{service}</p><StatusBadge status={a.status} /></div><div className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2"><span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" />{date}</span><span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-primary" />{a.appointment_time}</span><span className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-primary" />{doctor}</span></div>{a.notes && <p className="mt-3 border-t pt-3 text-xs text-muted-foreground">{a.notes}</p>}</div>;
}
function Empty({ title, detail, action }) { return <div className="rounded-2xl border border-dashed bg-card px-5 py-10 text-center"><CalendarDays className="mx-auto mb-3 h-8 w-8 text-muted-foreground/60" /><p className="font-semibold">{title}</p><p className="mb-4 mt-1 text-sm text-muted-foreground">{detail}</p>{action && <Button variant="outline" onClick={action}><Plus className="ml-2 h-4 w-4" />حجز موعد</Button>}</div>; }
