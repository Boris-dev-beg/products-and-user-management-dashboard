import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button, SmallButton } from "../common/Buttons";
import { FilterInput, SearchInput } from "../common/Inputs";
import { Products } from "../../Data/Mock_dashboard_data";
import Table from "./Tables";

export default function ProductsTable() {
  return (
    <div className="flex flex-col gap-4 px-6 py-3 bg-card-bg rounded-card">
              <h1 className="font-semibold text-xl">Products</h1>
              <div className="flex flex-col gap-5">
                <SearchBar />
                <Table
                  header={[
                    "Image",
                    "Name",
                    "Category",
                    "Prix",
                    "Stock",
                    "Marque",
                    "Actions",
                  ]}
                  body={Products}
                />
                <TabFooter />
              </div>
            </div>
  )
}

const SearchBar = () => {
  return (
    <form action="#" className="flex gap-8 w-full">
      <SearchInput />
      <FilterInput />
      <Button btnType="primary">
        <>
          <Plus />
          <h2 className="text-nowrap">Add Product</h2>
        </>
      </Button>
    </form>
  );
};

const TabFooter = () => {
  return (
    <div className="w-full flex gap-4 justify-between items-center">
      <h2 className="text-muted text-sm">Page 1 sur 20</h2>
      <div className="flex gap-4">
        {/* Directon btn */}
        <SmallButton>
          <ChevronLeft />
        </SmallButton>

        {/* Number */}
        <SmallButton isActive>1</SmallButton>
        <SmallButton>2</SmallButton>
        <SmallButton>3</SmallButton>

        {/*  Dots */}
        <SmallButton>...</SmallButton>
        {/* Numbers */}
        <SmallButton>20</SmallButton>

        {/* Directoni Btn */}
        <SmallButton>
          <ChevronRight />
        </SmallButton>
      </div>
    </div>
  );
};

