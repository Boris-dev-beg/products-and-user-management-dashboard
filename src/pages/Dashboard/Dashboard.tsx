import KPIsCard from "../../components/cards/KPIsCard";
import ProductsTable from "../../components/Tables/ProductsTable";
import UsersTable from "../../components/Tables/UsersTable";
import { useState } from "react";
import ProductDescription from "./products/ProductDescription";
import useProducts from "../../hooks/useProducts";
import ProductForm from "./products/ProductUpdateForm";
import useUsers from "../../hooks/useUsers";
import useCategories from "../../hooks/useCategories";
import type { Product, User } from "../../types/types";
import type { ErrorType } from "../../components/Errors/types/error.type";
import { BoxesIcon, ScanBox, Users2 } from "lucide-react";
import UserDescription from "./Users/UserDescription";
import ProductAddForm from "./products/ProductAddForm";

export default function Dashboard() {
  // ! States
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [isOpenFormAdd, setIsOpenFormAdd] = useState(false);
  const [showUserInfos, setShowUserInfos] = useState(false);
  const {
    product,
    products,
    loading,
    error,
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
    getUser,
    loading: userLoading,
    error: userError,
  } = useUsers();
  const { categories, loading: catLoading, error: catError } = useCategories();

  // ! Functions
  const handleOpen = (id: number) => {
    getOne(id);
    setIsOpen(true);
  };
  const handleOpenForm = (id: number) => {
    getOne(id);
    setIsOpen(false);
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
      <KPIs
        users={users}
        products={products}
        categories={categories}
        userLoading={userLoading}
        userError={userError}
        prodLoading={loading}
        prodError={error as ErrorType}
        catLoading={catLoading}
        catError={catError}
      />

      {/* Form Details */}
      {isOpen && !loading && (
        <ProductDescription
          openForm={handleOpenForm}
          product={product}
          close={() => setIsOpen(false)}
        />
      )}

      {/* Form Update */}
      {isOpenForm && (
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
          loading={loading}
          error={error}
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
          users={users}
          loading={userLoading}
          error={userError}
          ShowInfos={handleShowUserInfos}
        />
      </div>
    </>
  );
}

const KPIs = ({
  users,
  products,
  categories,
  userLoading,
  userError,
  prodLoading,
  prodError,
  catLoading,
  catError,
}: {
  userLoading: boolean;
  userError: ErrorType;
  prodLoading: boolean;
  prodError: ErrorType;
  catLoading: boolean;
  catError: ErrorType;
  users: User[];
  categories: string[];
  products: Product[];
}) => {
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
          error={kpi.error}
        />
      ))}
    </div>
  );
};
