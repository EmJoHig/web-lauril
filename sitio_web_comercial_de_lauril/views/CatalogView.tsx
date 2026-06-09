import React from "react";
import { CATEGORIES, type CategoryCode } from "../../src/data/categories";
import { Icons } from "../components/Icons";
import cloroCardImage from "../../src/assets/img-cards/cloro.webp";
import productsBackground from "../../src/assets/backgrounds/cleaning-factory-products.png";

type CatalogViewProps = {
  filteredProducts: Array<{
    id: number;
    name: string;
    categoryCode?: CategoryCode;
    category: string;
    description: string;
    image: string;
    badge?: string;
    badgeType?: string;
    fragrances?: string[];
  }>;
  searchTerm: string;
  selectedCategory: CategoryCode;
  onSearchTermChange: (value: string) => void;
  onSelectCategory: (value: CategoryCode) => void;
  onResetFilters: () => void;
  onNavigate: (page: string, anchorId?: string | null) => void;
  getWhatsAppProductLink: (productName: string) => string;
};

export default function CatalogView({
  filteredProducts,
  searchTerm,
  selectedCategory,
  onSearchTermChange,
  onSelectCategory,
  onResetFilters,
  onNavigate,
  getWhatsAppProductLink
}: CatalogViewProps) {
  return (
    <section id="productos" className="relative overflow-hidden py-12 bg-slate-50 min-h-[75vh] animate-fade-in">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: `url(${productsBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/18 via-white/88 to-red-900/10 backdrop-blur-[1px]" />
      <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-red-500/20 blur-3xl" />
      <div className="absolute -right-24 bottom-20 h-96 w-96 rounded-full bg-rose-600/15 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <button
              onClick={() => onNavigate("home")}
              className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-bold text-sm mb-2 transition-all hover:-translate-x-1"
            >
              ← Volver al Inicio
            </button>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Catálogo de Productos</h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Encontrá artículos de formulación profesional directa de fábricasss.
            </p>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.code}
                onClick={() => onSelectCategory(cat.code)}
                className={`flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-black uppercase tracking-wider border transition-all duration-300 ${selectedCategory === cat.code
                    ? "bg-red-600 text-white border-red-600 shadow-md scale-105"
                    : "bg-white text-slate-600 border-slate-200 hover:border-red-300 hover:text-red-600"
                  }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 p-6 mb-10 max-w-3xl mx-auto transition-all duration-300 hover:shadow-md hover:border-slate-200">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="w-full space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">
                ¿Qué producto estás buscando?
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Icons.Search />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => onSearchTermChange(event.target.value)}
                  placeholder="Ej: baja espuma, desengrasante, cloro, fragancias..."
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition duration-200"
                />
              </div>
            </div>

            <div className="w-full md:w-auto flex-shrink-0">
              <button
                onClick={onResetFilters}
                className="w-full px-5 py-4 rounded-xl border border-slate-200 hover:border-red-300 hover:bg-red-50 text-slate-700 hover:text-red-600 font-extrabold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95"
              >
                Limpiar
              </button>
            </div>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 items-start">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-[0_18px_55px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/5 hover:shadow-[0_28px_75px_rgba(220,38,38,0.16)] hover:border-red-500/35 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-2.5 group scale-[1.1] origin-center"
              >
                <div className="relative h-56 sm:h-60 bg-slate-100 select-none overflow-hidden border-b border-slate-200">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/5 to-slate-900/10" />
                  <img
                    src={cloroCardImage}
                    alt={prod.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:animate-[shine_0.8s_ease-in-out]" />

                  {prod.badge && (
                    <span
                      className={`absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm text-white transform group-hover:scale-110 transition-transform duration-300 ${prod.badgeType === "factory"
                          ? "bg-gradient-to-r from-red-600 to-rose-700"
                          : prod.badgeType === "bestseller"
                            ? "bg-gradient-to-r from-amber-500 to-orange-600"
                            : prod.badgeType === "promo"
                              ? "bg-gradient-to-r from-purple-600 to-indigo-600"
                              : "bg-gradient-to-r from-emerald-500 to-teal-600"
                        }`}
                    >
                      {prod.badge}
                    </span>
                  )}
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-black tracking-widest uppercase text-red-600 block mb-1 group-hover:text-red-500 transition-colors">
                      {prod.category}
                    </span>

                    <h3 className="font-extrabold text-slate-900 text-[20px] leading-tight mb-2 group-hover:text-red-600 transition-colors duration-300">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-500 mb-2 leading-relaxed font-normal">
                      {prod.description}
                    </p>

                    {prod.fragrances && (
                      <div className="mt-4 pt-3 border-t border-red-50/70 space-y-2">
                        <span className="text-[11px] font-black uppercase tracking-widest text-red-600 flex items-center gap-1.5">
                          <span>🌸</span> Fragancias Disponibles:
                        </span>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {prod.fragrances.map((frag) => (
                            <span
                              key={frag}
                              className="bg-red-50/50 hover:bg-red-500 hover:text-white hover:border-red-500 hover:scale-105 text-red-700 text-[13px] font-bold px-2.5 py-1.5 rounded-full border border-red-100 shadow-sm transition-all duration-200 cursor-default"
                            >
                              {frag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-50 mt-4">
                    <a
                      href={getWhatsAppProductLink(prod.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center bg-slate-50/80 hover:bg-emerald-500 hover:text-white text-slate-800 font-black py-3 px-4 rounded-xl border border-slate-200/80 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/15 active:scale-95 transition-all duration-300 text-sm gap-2"
                    >
                      <Icons.Whatsapp />
                      Consultar por WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto shadow-md">
            <span className="text-5xl block mb-4 animate-bounce">🔍</span>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              No encontramos coincidencias
            </h3>
            <p className="text-slate-500 text-sm mb-6">
              Probá buscando con otras palabras o restablecé las categorías para ver todo el stock.
            </p>
            <button
              onClick={onResetFilters}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-xl transition duration-200 shadow-md hover:shadow-red-600/10 active:scale-95"
            >
              Ver todos los productos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
