import { Search } from "lucide-react";
import useProducts from "../../hooks/useProducts";

export function SearchInput() {
  const { search: setSearch } = useProducts();
  return (
    <div className="input-search-container w-2/3">
      <span className="input-search-icon-container cursor-pointer z-50">
        <Search className="" />
      </span>
      <input
        type="search"
        name="q"
        onChange={(e) => setSearch(e.target.value)}
        className="input w-full pl-12 pr-4"
        placeholder="Search by name..."
      />
    </div>
  );
}

export function FilterInput() {
  const { categories, filter } = useProducts();
  console.log(categories);

  return (
    <select
      onChange={(e) => filter(e.target.value)}
      name="cat"
      className="input text-muted w-1/3"
    >
      <option value="all">All categories</option>
      {categories.map((cat, index) => (
        <option value="category_value" key={index}>
          category name
        </option>
      ))}
    </select>
  );
}
