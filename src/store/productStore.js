import { create } from "zustand";

const useProductStore = create((set) => ({
  products: [],

  searchQuery: "",
  selectedCategory: "all",

  minPrice: "",
  maxPrice: "",

  loading: false,
  error: null,

  setProducts: (products) => set({ products }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setSelectedCategory: (category) =>
    set({ selectedCategory: category }),

  setMinPrice: (price) => set({ minPrice: price }),

  setMaxPrice: (price) => set({ maxPrice: price }),

  resetFilters: () =>
    set({
      searchQuery: "",
      selectedCategory: "all",
      minPrice: "",
      maxPrice: "",
    }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),
}));

export default useProductStore;