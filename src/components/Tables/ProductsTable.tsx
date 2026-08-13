import { Plus } from "lucide-react";
import { Button } from "../common/Buttons";
import { FilterInput, SearchInput } from "../common/Inputs";
import { ProductTable } from "./Tables";
import { TabFooter } from "../common/TabFooter";
import type { ErrorType } from "../Errors/types/error.type";
import usePagination from "../../hooks/usePagination";
import { useState } from "react";
import type { Product } from "../../types/types";

export default function ProductsTable({
  Open,
  OpenForm,
  OpenFormAdd,
  products,
  loading,
  error,
  deleteProduct,
  search,
  filter,
}: {
  OpenFormAdd: () => void;
  deleteProduct: (id: number) => void;
  OpenForm: (id: number) => void;
  Open: (id: number) => void;
  products: Product[];
  loading: boolean;
  error: ErrorType | null;
  search: (searchTerm: string) => void;
  filter: (category: string) => void;
}) {
  // ! States
  const {
    productsToShow,
    actualPage,
    numberOfPages,
    GotoNextPage,
    GoToPreviousPage,
    setActualPage,
  } = usePagination(products, 5);

  // ! Functions

  // ! Render
  return (
    <div className="flex flex-col gap-4 px-6 py-3 bg-card-bg rounded-card">
      <h1 className="font-semibold text-xl text-heading">Products</h1>
      <div className="flex flex-col gap-5">
        <SearchBar OpenFormAdd={OpenFormAdd} search={search} filter={filter} />
        <ProductTable
          Open={Open}
          OpenForm={OpenForm}
          error={error as ErrorType}
          loading={loading}
          deleteProduct={deleteProduct}
          header={[
            "Image",
            "Name",
            "Category",
            "Price",
            "Stock",
            "Brand",
            "Actions",
          ]}
          body={productsToShow as Product[]}
        />
        <TabFooter
          ChangePage={(nbre: number) => setActualPage(nbre)}
          actualPage={actualPage}
          numberOfPages={numberOfPages}
          Next={GotoNextPage}
          Prev={GoToPreviousPage}
        />
      </div>
    </div>
  );
}

const SearchBar = ({
  search,
  filter,
  OpenFormAdd,
}: {
  OpenFormAdd: () => void;
  search: (name: string) => void;
  filter: (cat: string) => void;
}) => {
  // ! States
  const [searchValue, setSearchValue] = useState<string>("");

  // ! Functions
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    search(value);
    setSearchValue(value);
  };
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value !== "all") {
      filter(value);
    } else {
      window.location.reload();
    }
  };

  // ! Render
  return (
    <div className="flex gap-8 w-full">
      <SearchInput searchValue={searchValue} handleChange={handleChange} />
      <FilterInput handleCategoryChange={handleCategoryChange} />
      <Button btnType="primary" OnClick={OpenFormAdd}>
        <>
          <Plus />
          <h2 className="text-nowrap">Add Product</h2>
        </>
      </Button>
    </div>
  );
};
