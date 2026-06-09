import React from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../../data/categories";
import useBubbleBackground from "../../hooks/useBubbleBackground";
import categoriesBackground from "../../assets/backgrounds/categories-red-wave-bg.png";

const categoryAccents = [
  "from-red-500 via-rose-500 to-orange-400",
  "from-emerald-500 via-teal-500 to-lime-400",
  "from-sky-500 via-cyan-500 to-blue-500",
  "from-violet-500 via-fuchsia-500 to-pink-500",
  "from-amber-500 via-orange-500 to-red-500",
  "from-lime-500 via-emerald-500 to-cyan-500",
  "from-orange-500 via-red-500 to-rose-600",
  "from-pink-500 via-rose-500 to-red-500",
  "from-blue-500 via-indigo-500 to-violet-500"
];

export default function Categories() {
  const navigate = useNavigate();
  useBubbleBackground("categories-bubble-bg", true, 32);

  return (
    <section
      id="categorias"
      className="relative overflow-hidden py-20 bg-white border-b border-red-100"
    >
      {/* Fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-75"
        style={{ backgroundImage: `url(${categoriesBackground})` }}
      />

      {/* Overlay casi transparente */}
      <div className="absolute inset-0 bg-white/80" />

      {/* Gradiente MUY suave */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-red-100/5" />

      {/* Burbujas */}
      <div
        id="categories-bubble-bg"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-5"
      />

      {/* Luces */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-red-500/3 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-rose-500/3 blur-3xl pointer-events-none" />

      {/* Fade superior */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />

      {/* Fade inferior */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-transparent to-white/10 pointer-events-none" />

      {/* Línea superior */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-700 via-rose-400 to-red-900" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-red-700 font-extrabold mb-3">
              <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_0_6px_rgba(220,38,38,0.08)]" />
              Variedad para Hogar y Empresas
            </span>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
              Nuestras Categorías
            </h2>
          </div>

          <p className="text-slate-700 max-w-xl mt-3 md:mt-0 text-lg sm:text-xl font-semibold leading-relaxed">
            Seleccioná una categoría para explorar los productos disponibles.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {CATEGORIES.map((cat, index) => (
            <button
              key={cat.code}
              onClick={() => {
                navigate(`/catalogo?categoria=${cat.code}`);
              }}
              className="relative min-h-[168px] overflow-hidden flex flex-col items-center justify-center p-6 rounded-2xl border border-white/60 bg-white/55 shadow-[0_20px_48px_rgba(127,29,29,0.10)] ring-1 ring-red-100/40 backdrop-blur-lg hover:bg-white/70 hover:shadow-[0_28px_70px_rgba(127,29,29,0.16)] hover:-translate-y-2 hover:border-red-200 active:scale-95 transition-all duration-500 text-center group"
            >
              <span
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${categoryAccents[index % categoryAccents.length]
                  }`}
              />

              <span
                className={`absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gradient-to-br ${categoryAccents[index % categoryAccents.length]
                  } opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-20 group-hover:scale-125`}
              />

              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />

              <span
                className={`relative mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${categoryAccents[index % categoryAccents.length]
                  } shadow-lg shadow-slate-900/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}
              >
                <span className="text-4xl transition-transform duration-500 group-hover:scale-110">
                  {cat.icon}
                </span>
              </span>

              <h3 className="relative font-extrabold text-slate-900 text-xl sm:text-xl leading-tight uppercase tracking-wider transition-colors duration-300 group-hover:text-red-700">
                {cat.name}
              </h3>

              <span className="relative mt-4 inline-flex min-h-8 items-center justify-center rounded-full border border-red-100/60 bg-red-50/60 px-3 py-1 text-[11px] text-red-600 font-black opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                Explorar →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
