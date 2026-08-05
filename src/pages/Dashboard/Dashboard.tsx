import KPIsCard from "../../components/cards/KPIsCard";
import { KPIsDatas } from "../../Data/Mock_dashboard_data";
import ProductsTable from "../../components/Tables/ProductsTable";
import UsersTable from "../../components/Tables/UsersTable";

export default function Dashboard() {
  return (
    <>
      {/* KPIS Card */}
      <div className="grid grid-cols-3 pb-4 gap-4 w-full lg:w-4/5">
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

      <div className="flex flex-col gap-4 w-full h-full">
        {/* Products */}
        <ProductsTable />
        {/* Users */}
        <UsersTable />
      </div>
    </>
  );
}
