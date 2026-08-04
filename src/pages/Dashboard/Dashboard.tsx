import KPIsCard from "../../components/cards/KPIsCard";
import { KPIsDatas } from "../../Data/Mock_dashboard_data";

export default function Dashboard() {
  return (
    <>
      {/* KPIS Card */}
      <div className="grid grid-cols-3 py-4 gap-4 w-full lg:w-4/5">
        {KPIsDatas.map((kpi, index) => (
          <KPIsCard
            key={index}
            icon={kpi.icon}
            iconColor={kpi.iconColor}
            title={kpi.title}
            subtitle={kpi.subtitle}
            value={kpi.value}
          />
        ))}
      </div>
    </>
  );
}
