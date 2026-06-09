import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PRODUCTS_DATA } from "../data/products";
import { CATEGORIES, getCategoryCode } from "../data/categories";
import CategoryChips from "../components/catalog/CategoryChips";
import SearchBar from "../components/catalog/SearchBar";
import ProductGrid from "../components/catalog/ProductGrid";
import productsBackground from "../assets/backgrounds/cleaning-factory-products.png";

export default function CatalogPage() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("categoria");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    getCategoryCode(categoryParam)
  );

  useEffect(() => {
    setSelectedCategory(getCategoryCode(categoryParam));
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((prod) => {
      const matchesSearch =
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || prod.categoryCode === selectedCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.name.localeCompare(b.name, "es"));
  }, [searchTerm, selectedCategory]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
  };

  return (
    <section
      id="productos"
      className="relative overflow-hidden py-12 min-h-[75vh] animate-fade-in bg-slate-50"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: `url(${productsBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/18 via-white/88 to-red-900/10 backdrop-blur-[1px]" />
      <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-red-500/20 blur-3xl" />
      <div className="absolute -right-24 bottom-20 h-96 w-96 rounded-full bg-rose-600/15 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 mb-8 lg:grid-cols-[240px_1fr] lg:items-start">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-bold text-sm mb-2 transition-all hover:-translate-x-1"
            >
              ← Volver al Inicio
            </Link>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
              Catálogo de Productos
            </h1>
            {/* <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Encontrá artículos de formulación profesional directa de fábrica.
            </p> */}
          </div>

          <div className="min-w-0 lg:pt-12">
            <CategoryChips
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onReset={resetFilters}
        />

        <div
          key={`${selectedCategory}-${searchTerm}`}
          className="catalog-list-transition"
        >
          <ProductGrid products={filteredProducts} onResetFilters={resetFilters} />
        </div>

        {selectedCategory !== "all" &&
          !CATEGORIES.some((cat) => cat.code === selectedCategory) && (
            <div className="mt-8 text-center text-xs text-slate-400">
              La categoría seleccionada no existe. Mostrando todo el catálogo.
            </div>
          )}
      </div>
    </section>
  );
}
