"use client";

import { useEffect, useState } from "react";
import useProductStore from "@/store/productStore";
import ProductFilters from "@/components/products/ProductFilters";

function ProductSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-6 w-20 rounded-full bg-slate-200" />
        <div className="h-5 w-5 rounded bg-slate-200" />
      </div>

      <div className="mt-6 h-6 w-3/4 rounded bg-slate-200" />
      <div className="mt-3 h-4 w-1/2 rounded bg-slate-100" />

      <div className="mt-8 border-t border-slate-100 pt-4">
        <div className="h-7 w-28 rounded bg-slate-200" />
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div aria-label="Loading products" aria-busy="true">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="h-6 w-36 animate-pulse rounded bg-slate-200" />
          <div className="mt-2 h-4 w-48 animate-pulse rounded bg-slate-100" />
        </div>

        <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export default function ProductList() {


const products = useProductStore((state) => state.products);
const loading = useProductStore((state) => state.loading);
const error = useProductStore((state) => state.error);

const setProducts = useProductStore((state) => state.setProducts);
const setLoading = useProductStore((state) => state.setLoading);
const setError = useProductStore((state) => state.setError);

const [retryCount, setRetryCount] = useState(0);

const searchQuery = useProductStore((state) => state.searchQuery);
const selectedCategory = useProductStore((state) => state.selectedCategory);
const minPrice = useProductStore((state) => state.minPrice);
const maxPrice = useProductStore((state) => state.maxPrice);

const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase().trim();
  
    const name = String(product.name ?? "").toLowerCase();
    const category = String(product.category ?? "").toLowerCase();
  
    const price = Number(product.price);
  
    // Search 
    const matchesSearch =name.includes(query) || category.includes(query);
  
    // Category
    const matchesCategory =selectedCategory === "all" || category === selectedCategory.toLowerCase();
  
    // Minimum price 
    const matchesMinPrice = minPrice === "" || price >= Number(minPrice);
  
    // Maximum price 
    const matchesMaxPrice = maxPrice === "" || price <= Number(maxPrice);
  
    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {

        setLoading(true);
        setError(null);

      try {
        const response = await fetch("/api/products", {
          signal: controller.signal,
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(
            result?.error?.message || "Failed to fetch products."
          );
        }
        if (!Array.isArray(result.data)) {
            throw new Error("Invalid products response.");
          }
        setProducts(result.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchProducts();
    return () => controller.abort();
  }, [retryCount]);

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-12 text-center">
        <h2 className="text-lg font-semibold text-red-900">
          Unable to load products
        </h2>
        <p className="mt-2 text-sm text-red-700">{error}</p>
        <button
          onClick={() => setRetryCount((count) => count + 1)}
          className="mt-5 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Try again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          No products yet
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Products will appear here once they are added.
        </p>
      </div>
    );
  }

  return (
    <section>
    <ProductFilters />
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            All Products
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Browse our available products.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-600">
        {filteredProducts.length} products
        </span>
      </div>

      {filteredProducts.length === 0 ? (
  <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
    <h2 className="text-lg font-semibold text-slate-900">
      No matching products
    </h2>

    <p className="mt-2 text-sm text-slate-500">
    Try changing your search, category, or price filters.
    </p>
  </div>
):(
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {product.category}
              </span>

              <span className="text-xs text-slate-400">
                #{product.id}
              </span>
            </div>

            <h3 className="mt-6 text-lg font-semibold text-slate-900 transition group-hover:text-blue-700">
              {product.name}
            </h3>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Price
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                  maximumFractionDigits: 2,
                }).format(Number(product.price))}
              </p>
            </div>
          </article>
        ))}
      </div>
      )}
    </section>
  );
}