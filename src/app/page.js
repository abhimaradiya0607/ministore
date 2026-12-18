import ProductList from "@/components/products/ProductList";
import ProductForm from "@/components/products/ProductForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            MiniStore
          </h1>
          <p className="mt-2 text-slate-500">
            Simple and efficient product management.
          </p>
        </header>
        <ProductForm />
        <ProductList />
      </div>
    </main>
  );
}