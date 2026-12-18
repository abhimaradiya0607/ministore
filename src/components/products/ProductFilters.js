"use client";

import useProductStore from "@/store/productStore";

export default function ProductFilters() {
  const products = useProductStore((state) => state.products);

  const searchQuery = useProductStore((state) => state.searchQuery);
  const selectedCategory = useProductStore(
    (state) => state.selectedCategory
  );
  const minPrice = useProductStore((state) => state.minPrice);
  const maxPrice = useProductStore((state) => state.maxPrice);

  const setSearchQuery = useProductStore(
    (state) => state.setSearchQuery
  );
  const setSelectedCategory = useProductStore(
    (state) => state.setSelectedCategory
  );
  const setMinPrice = useProductStore((state) => state.setMinPrice);
  const setMaxPrice = useProductStore((state) => state.setMaxPrice);
  const resetFilters = useProductStore((state) => state.resetFilters);

  //unique cartegory
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <div className="mb-8 flex flex-col gap-4">
      
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="search"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-11 flex-1 rounded-lg border border-slate-200 bg-white px-4 text-sm"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="h-11 rounded-lg border border-slate-200 bg-white px-4 text-sm sm:w-56"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="number"
          placeholder="Minimum price"
          min="0"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="h-11 rounded-lg border border-slate-200 bg-white px-4 text-sm"
        />

        <input
          type="number"
          placeholder="Maximum price"
          min="0"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="h-11 rounded-lg border border-slate-200 bg-white px-4 text-sm"
        />

        <button
          onClick={resetFilters}
          className="h-11 rounded-lg border border-slate-200 px-5 text-sm font-medium hover:bg-slate-100"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}