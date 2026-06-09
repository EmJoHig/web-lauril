import React from "react";
import { Icons } from "../icons";

type DownloadPriceListProps = {
  onOpenPdf: () => void;
};

export default function DownloadPriceList({ onOpenPdf }: DownloadPriceListProps) {
  return (
    <section className="relative overflow-hidden py-20 bg-white">
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-slate-950/18 via-rose-100/35 to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 to-rose-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full filter blur-2xl pointer-events-none transition-transform duration-700 group-hover:scale-110"></div>

          <div className="space-y-4 max-w-lg text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-red-100 font-extrabold bg-white/15 px-3.5 py-1.5 rounded-full inline-block hover:scale-105 transition-transform duration-200 cursor-default">
              Lista de Precios
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Descargá nuestra lista de precios
            </h2>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <button
              onClick={onOpenPdf}
              className="w-full inline-flex items-center justify-center bg-white text-rose-950 font-black px-8 py-4 rounded-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg text-lg gap-2"
            >
              <Icons.Download />
              Descargar PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
