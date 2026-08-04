import { Search } from "lucide-react";

export function SearchInput() {
  return (
    <div className="input-search-container w-2/3">
      <span className="input-search-icon-container cursor-pointer z-50">
        <Search className="" />
      </span>
      <input
        type="search"
        name="q"
        className="input w-full pl-12 pr-4"
        placeholder="Search by name..."
      />
    </div>
  );
}

export function FilterInput() {
  return (
    <select name="cat" className="input text-muted w-1/3">
      <option value="all">All categories</option>
      <option value="iphone">Iphone</option>
    </select>
  );
}
