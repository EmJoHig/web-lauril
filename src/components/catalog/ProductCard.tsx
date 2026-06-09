import React from "react";
import type { Product } from "../../types/product";
import { Icons } from "../icons";
import { getWhatsAppProductLink } from "../../utils/whatsapp";
import { getCategoryName } from "../../data/categories";
import cloroCardImage from "../../assets/img-cards/cloro.webp";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const categoryName = getCategoryName(product.categoryCode);
  const productImage = product.imageUrl ?? cloroCardImage;
  const formattedPrice = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(product.price);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_18px_55px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/5 hover:shadow-[0_28px_75px_rgba(220,38,38,0.16)] hover:border-red-500/35 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-2.5 group">
      <div className="relative h-56 sm:h-60 bg-slate-100 select-none overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/5 to-slate-900/10" />
        <img
          src={productImage}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:animate-[shine_0.8s_ease-in-out]" />

        {/* {product.badge && (
          <span
            className={`absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm text-white transform group-hover:scale-110 transition-transform duration-300 ${product.badgeType === "factory"
                ? "bg-gradient-to-r from-red-600 to-rose-700"
                : product.badgeType === "bestseller"
                  ? "bg-gradient-to-r from-amber-500 to-orange-600"
                  : product.badgeType === "promo"
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600"
                    : "bg-gradient-to-r from-emerald-500 to-teal-600"
              }`}
          >
            {product.badge}
          </span>
        )} */}
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-black tracking-widest uppercase text-red-600 block mb-1 group-hover:text-red-500 transition-colors">
            {categoryName}
          </span>

          <h3 className="font-extrabold text-slate-900 text-[20px] leading-tight mb-2 group-hover:text-red-600 transition-colors duration-300">
            {product.name}
          </h3>
          <div className="mb-3 inline-flex items-center rounded-2xl bg-gradient-to-r from-red-600 to-rose-700 px-4 py-2 text-white shadow-lg shadow-red-900/15 ring-1 ring-red-500/20">
            <span className="text-[11px] font-black uppercase tracking-widest text-red-100 mr-2">
              Precio
            </span>
            <span className="text-2xl font-black leading-none">
              {formattedPrice}
            </span>
          </div>
          {/* <p className="text-xs text-slate-500 mb-2 leading-relaxed font-normal">
            {product.description}
          </p> */}

          {product.fragrances && (
            <div className="mt-4 pt-3 border-t border-red-50/70 space-y-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-red-600 flex items-center gap-1.5">
                <span>🌸</span> Fragancias Disponibles:
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {product.fragrances.map((frag) => (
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
            href={getWhatsAppProductLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-700 text-white font-black py-3 px-4 rounded-xl border border-emerald-500 hover:border-emerald-700 hover:shadow-lg hover:shadow-emerald-700/20 active:scale-95 transition-all duration-300 text-[1rem] gap-2"
          >
            <Icons.Whatsapp />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
