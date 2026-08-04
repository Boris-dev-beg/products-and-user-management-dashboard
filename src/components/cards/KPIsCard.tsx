import type { LucideIcon } from "lucide-react";

export default function KPIsCard({
  icon: Icon,
  iconColor,
  title,
  value,
  subtitle,
}: {
  icon: LucideIcon;
  iconColor: string;
  title: string;
  value: number;
  subtitle: string;
}) {
  return (
    <div className="kpi-card">
      <span
        className={`kpi-card-icon ${iconColor == "blue" ? "bg-kpi-blue-bg text-kpi-blue-icon" : iconColor == "green" ? "bg-kpi-green-bg text-kpi-green-icon" : "bg-kpi-purple-bg text-kpi-purple-icon"}`}
      >
        <Icon className="size-10" />
      </span>
      <div className="flex flex-col">
        <h2 className="kpi-card-title">{title}</h2>
        <h1 className="kpi-card-value">{value}</h1>
        <h2 className="kpi-card-title text-sm font-medium">{subtitle}</h2>
      </div>
    </div>
  );
}
