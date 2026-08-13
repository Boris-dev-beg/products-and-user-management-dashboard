import KPIsCard from "../../components/cards/KPIsCard";
import ProductsTable from "../../components/Tables/ProductsTable";
import UsersTable from "../../components/Tables/UsersTable";
import { useState } from "react";
import ProductDescription from "./products/ProductDescription";
import useProducts from "../../hooks/useProducts";
import ProductForm from "./products/ProductUpdateForm";
import useUsers from "../../hooks/useUsers";
import useCategories from "../../hooks/useCategories";
import type { ErrorType } from "../../components/Errors/types/error.type";
import { BoxesIcon, ScanBox, Users2 } from "lucide-react";
import UserDescription from "./Users/UserDescription";
import ProductAddForm from "./products/ProductAddForm";
import { useProductDescriptionStore } from "../../store/Product_Description.store";

export default function Dashboard() {
  // ! States
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [isOpenFormAdd, setIsOpenFormAdd] = useState(false);
  const [showUserInfos, setShowUserInfos] = useState(false);
  const {
    product,
    products,
    ProdError,
    isPending,
    search,
    filter,
    getOne,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();
  const {
    users,
    user,
    search: userSearch,
    getUser,
    isPending: userLoading,
    usersError: userError,
  } = useUsers();

  const isOpen = useProductDescriptionStore((state) => state.isOpen);
  const closeWindow = useProductDescriptionStore((state) => state.closeWindow);
  const openWindow = useProductDescriptionStore((state) => state.openWindow);

  // ! Functions
  const handleOpen = (id: number) => {
    openWindow();
    getOne(id);
    console.log("Product (Dashboard)", product);
  };
  const handleOpenForm = (id: number) => {
    getOne(id);
    closeWindow();
    setIsOpenForm(true);
  };
  const handleShowUserInfos = (id: number) => {
    getUser(id);
    setShowUserInfos(true);
  };

  // ! Render
  return (
    <>
      {/* KPIS Card */}
      <KPIs />

      {/* Form Details */}
      {isOpen && (
        <ProductDescription
          openForm={handleOpenForm}
          product={product}
        />
      )}

      {/* Form Update */}
      {isOpenForm && product && (
        <ProductForm
          updateProduct={updateProduct}
          product={product}
          close={() => setIsOpenForm(false)}
        />
      )}

      {/* Form Add Product */}
      {isOpenFormAdd && (
        <ProductAddForm
          addProduct={addProduct}
          close={() => setIsOpenFormAdd(false)}
        />
      )}

      {/* User infos */}
      {showUserInfos && (
        <UserDescription user={user} close={() => setShowUserInfos(false)} />
      )}
      <div className="flex flex-col gap-4 w-full h-full">
        {/* Products */}
        <ProductsTable
          products={products}
          loading={isPending}
          error={ProdError}
          deleteProduct={deleteProduct}
          search={search}
          filter={filter}
          Open={handleOpen}
          OpenForm={handleOpenForm}
          OpenFormAdd={() => {
            setIsOpenFormAdd(true);
          }}
        />
        {/* Users */}
        <UsersTable
          search={userSearch}
          users={users}
          loading={userLoading}
          error={userError as ErrorType}
          ShowInfos={handleShowUserInfos}
        />
      </div>
    </>
  );
}

const KPIs = () => {
  const {
    products,
    isPending: prodLoading,
    ProdError: prodError,
  } = useProducts();
  const { users, isPending: userLoading, usersError: userError } = useUsers();
  const { categories, loading: catLoading, error: catError } = useCategories();
  const KPIsDatas = [
    {
      icon: ScanBox,
      title: "Products",
      value: products?.length || 0,
      subtitle: "All Products",
      iconColor: "blue",
      error: prodError,
      loading: prodLoading,
    },
    {
      icon: Users2,
      title: "Users",
      value: users?.length || 0,
      subtitle: "Total Users",
      iconColor: "green",
      error: userError,
      loading: userLoading,
    },
    {
      icon: BoxesIcon,
      title: "Categories",
      value: categories?.length || 0,
      subtitle: "Available Categrories",
      iconColor: "purple",
      error: catError,
      loading: catLoading,
    },
  ];
  return (
    <div className="grid grid-cols-3 pb-4 gap-4 w-full lg:w-4/5">
      {KPIsDatas.map((kpi, index) => (
        <KPIsCard
          key={index}
          icon={kpi.icon}
          iconColor={kpi.iconColor}
          title={kpi.title}
          subtitle={kpi.subtitle}
          value={kpi.value}
          loading={kpi.loading}
          error={kpi.error as ErrorType}
        />
      ))}
    </div>
  );
};
