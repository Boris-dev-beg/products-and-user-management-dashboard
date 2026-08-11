import { Search } from "lucide-react";
// import useProducts from "../../hooks/useProducts";
import type React from "react";
import useCategories from "../../hooks/useCategories";

export function SearchInput({
  searchValue,
  handleChange,
}: {
  searchValue: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="input-search-container w-2/3">
      <button
        disabled={searchValue === ""}
        className="input-search-icon-container text-heading disabled:text-body cursor-pointer z-10 disabled:cursor-default"
      >
        <Search />
      </button>
      <input
        type="text"
        onChange={handleChange}
        value={searchValue}
        className="input w-full pl-12 pr-4"
        placeholder="Search by name..."
      />
    </div>
  );
}

export function FilterInput({
  handleCategoryChange,
}: {
  handleCategoryChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  const { categories } = useCategories();

  return (
    <select
      onChange={handleCategoryChange}
      name="cat"
      className="input text-muted w-1/3 capitalize"
    >
      <option value="all">All categories</option>
      {categories.map((cat, index) => (
        <option value={cat} key={index}>
          {cat}
        </option>
      ))}
    </select>
  );
}
