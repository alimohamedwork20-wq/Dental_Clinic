import { db } from "./mock-db";

// Sends an event to the matching N8N webhook URL configured on the Integrations page.
// Later this can move to the server; the calling pages won't need to change.
export async function triggerWebhook(event: string, data: unknown) {
  const hooks = db.list("webhooks").filter((h) => h.active && h.url && h.event === event);
  return Promise.allSettled(
    hooks.map((h) =>
      fetch(h.url, {
        method: "POST",
        mode: "no-cors",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ event, data, sent_at: new Date().toISOString() }),
      }),
    ),
  );
}

export const WEBHOOK_EVENTS = [
  { value: "patient.created", label: "تسجيل مريض جديد" },
  { value: "appointment.created", label: "حجز موعد" },
  { value: "appointment.confirmed", label: "تأكيد موعد" },
  { value: "appointment.cancelled", label: "إلغاء موعد" },
  { value: "visit.created", label: "تسجيل زيارة" },
];
