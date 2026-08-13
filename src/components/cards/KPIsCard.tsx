import type { LucideIcon } from "lucide-react";
import type { ErrorType } from "../Errors/types/error.type";

export default function KPIsCard({
  icon: Icon,
  iconColor,
  title,
  value,
  subtitle,
  loading,
  error,
}: {
  loading: boolean;
  error: ErrorType;
  icon: LucideIcon;
  iconColor: string;
  title: string;
  value: number;
  subtitle: string;
}) {
  return (
    <div className="kpi-card" >
      <span
        className={`kpi-card-icon ${iconColor == "blue" ? "bg-kpi-blue-bg text-kpi-blue-icon" : iconColor == "green" ? "bg-kpi-green-bg text-kpi-green-icon" : "bg-kpi-purple-bg text-kpi-purple-icon"}`}
      >
        <Icon className="size-10" />
      </span>
      <div className="flex flex-col">
        <h2 className="kpi-card-title">{title}</h2>
        {loading ? (
          <span className="bg-muted/20 animate-pulse rounded-xl h-6 w-full" />
        ) : error ? (
          <span className="text-orange-300 font-semibold text-xl">--/--</span>
        ) : (
          <h1 className="kpi-card-value">{value}</h1>
        )}
        <h2 className="kpi-card-title text-sm font-medium">{subtitle}</h2>
      </div>
    </div>
  );
}
