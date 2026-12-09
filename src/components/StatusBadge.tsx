import { STATUS_LABELS, STATUS_STYLES, SOURCE_LABELS } from "@/lib/labels";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium", STATUS_STYLES[status])}>
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

export function SourceBadge({ source }: { source: string }) {
  return (
    <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs", source === "agent" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground")}>
      {SOURCE_LABELS[source] ?? source}
    </span>
  );
}
