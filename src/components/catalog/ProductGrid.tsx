import React from "react";
import type { Product } from "../../types/product";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  onResetFilters: () => void;
};

export default function ProductGrid({ products, onResetFilters }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto shadow-md">
        <span className="text-5xl block mb-4 animate-bounce">🔍</span>
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          No encontramos coincidencias
        </h3>
        <p className="text-slate-500 text-sm mb-6">
          Probá buscando con otras palabras o restablecé las categorías para ver
          todo el stock.
        </p>
        <button
          onClick={onResetFilters}
          className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-xl transition duration-200 shadow-md hover:shadow-red-600/10 active:scale-95"
        >
          Ver todos los productos
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
