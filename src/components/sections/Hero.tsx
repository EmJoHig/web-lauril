import React from "react";
import { Link } from "react-router-dom";
import { Icons } from "../icons";
import { getWhatsAppGeneralLink } from "../../utils/whatsapp";
import useBubbleBackground from "../../hooks/useBubbleBackground";
import heroBackground from "../../assets/backgrounds/cleaning-factory-wide.png";

type HeroProps = {
  onOpenPdf: () => void;
};

export default function Hero({ onOpenPdf }: HeroProps) {
  useBubbleBackground("bubble-bg", true);

  return (
    <section id="hero" className="relative shimmer-bg text-white py-24 lg:py-32 overflow-hidden shadow-inner">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-screen"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/85 via-red-700/72 to-rose-900/82" />
      <div id="bubble-bg" className="absolute inset-0 overflow-hidden pointer-events-none z-0"></div>

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/20 rounded-full filter blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-rose-500/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-red-950/40 to-red-950/80 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 mb-8 transition-all duration-300 hover:border-white/40 hover:scale-105 shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping"></span>
            <span className="text-xs sm:text-sm font-extrabold tracking-wider uppercase text-red-100">
              Fábrica en La Plata • Distribución Directa
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-6">
            Productos de limpieza que{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-rose-200 to-white drop-shadow-sm">
              realmente rinden
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-200 font-medium mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            Fábrica propia • Entregas en La Plata
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
            <Link
              to="/catalogo"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-rose-950 font-black text-[1.32rem] px-8 py-4 rounded-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-black/10 hover:shadow-white/5"
            >
              Ver Catálogo de Productos
            </Link>
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-[1.32rem] px-8 py-4 rounded-xl hover:scale-105 hover:from-emerald-400 hover:to-teal-500 active:scale-95 transition-all duration-300 gap-2 shadow-xl shadow-emerald-950/20 hover:shadow-emerald-500/20 [&_svg]:h-[26px] [&_svg]:w-[26px]"
            >
              <Icons.Whatsapp />
              Pedir por WhatsApp
            </a>
          </div>

          <div className="mt-10 flex justify-center">
            <button
              onClick={onOpenPdf}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-yellow-950 font-black text-base px-5 py-2.5 rounded-lg hover:scale-105 hover:from-yellow-300 hover:via-amber-300 hover:to-yellow-400 active:scale-95 transition-all duration-300 shadow-lg shadow-yellow-900/20 hover:shadow-yellow-400/25 border border-yellow-200/40"
            >
              <span className="[&_svg]:w-[18px] [&_svg]:h-[18px]">
                <Icons.Download />
              </span>

              Descargar Lista de Precios
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
