import KPIsCard from "../../components/cards/KPIsCard";
import { KPIsDatas } from "../../Data/Mock_dashboard_data";
import ProductsTable from "../../components/Tables/ProductsTable";
import UsersTable from "../../components/Tables/UsersTable";
import { useState } from "react";
import ProductDescription from "./products/ProductDescription";
import useProducts from "../../hooks/useProducts";

export default function Dashboard() {
  // ! States
  const [isOpen, setIsOpen] = useState(false);
  const { product, products, loading, error, search, filter, getOne } =
    useProducts();
  // ! Functions
  const handleOpen = (id: number) => {
    setIsOpen(true);
    getOne(id);
    console.log("ID:", id, "Product:", product);
  };
  // ! Render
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

      {/* Form Details */}
      {isOpen && (
        <ProductDescription product={product} close={() => setIsOpen(false)} />
      )}
      <div className="flex flex-col gap-4 w-full h-full">
        {/* Products */}
        <ProductsTable
          products={products}
          loading={loading}
          error={error}
          search={search}
          filter={filter}
          Open={handleOpen}
        />
        {/* Users */}
        <UsersTable />
      </div>
    </>
  );
}
