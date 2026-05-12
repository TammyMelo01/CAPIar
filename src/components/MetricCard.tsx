import type { LucideIcon } from "lucide-react";

export function MetricCard({
  icon: Icon,
  label,
  value,
  trend,
  accent = "red"
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  trend: string;
  accent?: "red" | "yellow" | "green" | "blue";
}) {
  const accents = {
    red: "bg-svRed text-white",
    yellow: "bg-svYellow text-ink",
    green: "bg-success text-white",
    blue: "bg-info text-white"
  };

  return (
    <article className="rounded-lg border border-line bg-panel p-5 shadow-panel">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-muted">{label}</p>
          <strong className="mt-2 block text-3xl font-black tracking-normal text-ink">{value}</strong>
        </div>
        <span className={`grid size-11 place-items-center rounded-md ${accents[accent]}`}>
          <Icon size={21} strokeWidth={2.4} />
        </span>
      </div>
      <p className="mt-4 text-sm font-medium text-muted">{trend}</p>
    </article>
  );
}