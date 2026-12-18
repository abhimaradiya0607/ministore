import { create } from "zustand";

const useProductStore = create((set) => ({

  products: [],
  searchQuery: "",
  selectedCategory: "all",

  loading: false,
  error: null,

  setProducts:(products)=>set({ products }),

  setSearchQuery:(query)=>set({ searchQuery: query }),

  setSelectedCategory:(category) =>set({ selectedCategory: category }),

  setLoading:(loading)=>set({ loading }),

  setError:(error)=>set({ error }),
}));

export default useProductStore;