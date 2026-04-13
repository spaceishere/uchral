"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from "./components/productCard";

const fetchProducts = async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  return await res.json();
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <nav className="flex gap-4 mb-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>

      <input className="w-full p-3 border rounded-lg shadow-sm" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <p className="mt-2 text-gray-600">{search}</p>

      {loading ? (
        <p className="text-center mt-10 text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
}
