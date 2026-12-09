import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, Mail, MapPin, Cake, AlertTriangle } from "lucide-react";
import { useTable } from "@/lib/mock-db";
import { StatusBadge } from "@/components/StatusBadge";
import { money } from "@/lib/labels";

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
  component: PatientFile,
});

function PatientFile() {
  const { id } = Route.useParams();
  const p = useTable("patients").find((x) => x.id === id);
  const appts = useTable("appointments").filter((a) => a.patient_id === id);
  const visits = useTable("visits").filter((v) => v.patient_id === id);
  const services = useTable("services");
  const doctors = useTable("doctors");
  const nm = (list: any[], i?: string) => list.find((x) => x.id === i)?.name ?? "—";

  if (!p) return <div className="text-center text-muted-foreground">المريض غير موجود. <Link to="/patients" className="text-primary">العودة</Link></div>;

  return (
    <div className="space-y-6">
      <Link to="/patients" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"><ArrowRight className="h-4 w-4" /> سجلات المرضى</Link>
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground">{p.full_name[0]}</div>
          <div>
            <h1 className="text-2xl font-bold">{p.full_name}</h1>
            <p className="text-sm text-muted-foreground">{p.gender ?? ""}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <Info icon={Phone} v={p.phone} ltr />
          <Info icon={Mail} v={p.email} ltr />
          <Info icon={Cake} v={p.birth_date} />
          <Info icon={MapPin} v={p.address} />
        </div>
        {p.medical_notes && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
            <AlertTriangle className="h-4 w-4" /> {p.medical_notes}
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <h2 className="mb-4 font-semibold">المواعيد ({appts.length})</h2>
          <div className="divide-y">
            {appts.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-3 text-sm">
                <div><div className="font-medium">{nm(services, a.service_id)}</div><div className="text-xs text-muted-foreground" dir="ltr">{a.appointment_date} • {a.appointment_time}</div></div>
                <StatusBadge status={a.status} />
              </div>
            ))}
            {appts.length === 0 && <p className="text-sm text-muted-foreground">لا توجد مواعيد</p>}
          </div>
        </section>
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <h2 className="mb-4 font-semibold">الزيارات ({visits.length})</h2>
          <div className="space-y-3">
            {visits.map((v) => (
              <div key={v.id} className="rounded-xl bg-muted/50 p-3 text-sm">
                <div className="flex justify-between"><span className="font-medium">{v.diagnosis}</span><span className="text-xs text-muted-foreground" dir="ltr">{v.visit_date}</span></div>
                <div className="mt-1 text-muted-foreground">العلاج: {v.treatment} • {nm(doctors, v.doctor_id)} • {money(v.cost)}</div>
                {v.notes && <div className="mt-1 text-xs">{v.notes}</div>}
              </div>
            ))}
            {visits.length === 0 && <p className="text-sm text-muted-foreground">لا توجد زيارات</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

function Info({ icon: I, v, ltr }: { icon: any; v?: string | undefined; ltr?: boolean }) {
  return <div className="flex items-center gap-2 rounded-xl bg-secondary/60 px-3 py-2"><I className="h-4 w-4 text-primary" /><span dir={ltr ? "ltr" : undefined}>{v || "—"}</span></div>;
}
