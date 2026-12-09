import { createFileRoute } from "@tanstack/react-router";
import { CrudPage } from "@/components/shared/CrudPage";
import { money } from "@/lib/labels";

export const Route = createFileRoute("/_panel/services")({
  head: () => ({
    meta: [
      { title: "الخدمات والأسعار | عيادة الابتسامة" },
      { name: "description", content: "إدارة خدمات العيادة وأسعارها ومدة كل خدمة." },
      { property: "og:title", content: "الخدمات والأسعار | عيادة الابتسامة" },
      { property: "og:description", content: "قائمة خدمات طب الأسنان مع الأسعار." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <CrudPage
      title="الخدمات والأسعار"
      subtitle="الخدمات المقدمة في العيادة مع أسعارها"
      table="services"
      addLabel="إضافة خدمة"
      defaults={{ active: true, duration_minutes: 30 }}
      fields={[
        { name: "name", label: "اسم الخدمة", required: true },
        { name: "price", label: "السعر (ر.س)", type: "number", required: true },
        { name: "duration_minutes", label: "المدة (دقيقة)", type: "number" },
        { name: "active", label: "متاحة", type: "switch" },
        { name: "description", label: "الوصف", type: "textarea" },
      ]}
      columns={[
        { label: "الخدمة", render: (r) => <span className="font-medium">{r.name}</span> },
        { label: "الوصف", render: (r) => <span className="text-muted-foreground">{r.description}</span> },
        { label: "السعر", render: (r) => <span className="font-semibold text-primary">{money(r.price)}</span> },
        { label: "المدة", render: (r) => `${r.duration_minutes} دقيقة` },
        { label: "الحالة", render: (r) => (r.active ? "متاحة" : "موقوفة") },
      ]}
    />
  ),
});
