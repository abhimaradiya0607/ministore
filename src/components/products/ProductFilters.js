"use client";

import useProductStore from "@/store/productStore";

export default function ProductFilters() {
  const products = useProductStore((state) => state.products);

  const searchQuery = useProductStore((state) => state.searchQuery);
  const selectedCategory = useProductStore(
    (state) => state.selectedCategory
  );

  const setSearchQuery = useProductStore(
    (state) => state.setSearchQuery
  );

  const setSelectedCategory = useProductStore(
    (state) => state.setSelectedCategory
  );

  // Get unique categories from products
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row">
      {/* Search Input */}
      <div className="flex-1">
        <input
          type="search"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-11 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
        />
      </div>

      {/* Category Filter */}
      <div className="sm:w-56">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="h-11 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}