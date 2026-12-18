"use client";

import { useState } from "react";
import useProductStore from "@/store/productStore";

export default function ProductForm() {
  const products = useProductStore((state) => state.products);
  const setProducts = useProductStore((state) => state.setProducts);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const {name,value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          category: formData.category,
          price: Number(formData.price),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          result?.error?.message || "Failed to add product."
        );
      }
      // add new produt in zustand
      setProducts([result.data, ...products]);
      setFormData({
        name: "",
        category: "",
        price: "",
      });
      setSuccess("Product added successfully!");
    } catch (error) {
      setError(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="mb-5 text-xl font-bold text-slate-900">
        Add New Product
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            name="name"
            placeholder="Product name"
            value={formData.name}
            onChange={handleChange}
            required
            maxLength={100}
            className="h-11 rounded-lg border border-slate-200 px-4 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
            maxLength={50}
            className="h-11 rounded-lg border border-slate-200 px-4 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          />
          <input
            type="number"
            name="price"
            placeholder="Price (₹)"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            className="h-11 rounded-lg border border-slate-200 px-4 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          />

        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-5 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
        {error && (
          <p className="mt-3 text-sm text-red-600">{error}</p>
        )}
        {success && (
          <p className="mt-3 text-sm text-green-600">{success}</p>
        )}
      </form>
    </section>
  );
}