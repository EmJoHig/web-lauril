import React from "react";
import { CATEGORIES, PRODUCTS_DATA } from "../data";
import { Icons } from "./Icons";
import LaurilLogo from "./LaurilLogo";

type PdfModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onPrint: () => void;
};

export default function PdfModal({ isOpen, onClose, onPrint }: PdfModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in print:bg-white print:p-0">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col justify-between print:shadow-none print:max-h-none print:w-full print:rounded-none animate-scale-up">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50 print:hidden">
          <div className="flex items-center gap-3">
            <LaurilLogo className="w-10 h-10 shadow-sm" />
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">Lista de Precios Lauril</h3>
              <p className="text-xs text-slate-500">Precios actualizados directo de fábrica</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-red-600 p-2 rounded-lg hover:bg-slate-100 transition-all hover:rotate-90 duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-8 overflow-y-auto print:overflow-visible flex-grow space-y-8" id="printable-area">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b-2 border-slate-900">
            <div className="flex items-center gap-4">
              <LaurilLogo className="w-16 h-16 shadow-md" />
              <div className="space-y-0.5">
                <h1 className="text-3xl font-black tracking-wider text-slate-900">Lauril</h1>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Fábrica de Artículos de Limpieza de Alta Calidad
                </p>
                <p className="text-xs text-slate-400">La Plata, Buenos Aires, Argentina</p>
              </div>
            </div>
            <div className="text-right mt-4 sm:mt-0 text-xs text-slate-500 space-y-0.5">
              <p className="font-bold text-slate-800">Fecha de Emisión: 2026</p>
              <p>WhatsApp: +54 9 221 555-5555</p>
              <p>Email: ventas@lauril.com.ar</p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-600 text-xs leading-relaxed print:bg-white print:border-none">
            <p className="font-bold text-slate-900 mb-1">📢 Condiciones de Venta:</p>
            Los valores de la presente lista corresponden a pago en efectivo o transferencia bancaria. Sujetos a modificaciones. Consultá costo de reparto según tu zona en el casco urbano de La Plata.
          </div>

          <div className="space-y-6">
            {CATEGORIES.filter((cat) => cat.name !== "Todos").map((category, catIdx) => {
              const categoryProducts = PRODUCTS_DATA.filter(
                (product) => product.category === category.name
              );
              if (categoryProducts.length === 0) return null;

              return (
                <div
                  key={category.name}
                  className="space-y-2 animate-fade-in"
                  style={{ animationDelay: `${catIdx * 100}ms` }}
                >
                  <h3 className="font-extrabold text-slate-950 border-b border-slate-300 pb-1 text-sm uppercase tracking-wider print:text-black">
                    {category.name}
                  </h3>
                  <div className="overflow-hidden">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold print:bg-slate-100">
                          <th className="py-2 px-3">Producto</th>
                          <th className="py-2 px-3">Presentación</th>
                          <th className="py-2 px-3 text-right">Precio Unitario</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {categoryProducts.map((product) => (
                          <tr
                            key={product.id}
                            className="hover:bg-slate-50/50 transition-colors"
                          >
                            <td className="py-2 px-3 font-medium text-slate-900">
                              {product.name}
                            </td>
                            <td className="py-2 px-3 text-slate-500">
                              {product.presentation}
                            </td>
                            <td className="py-2 px-3 text-right font-bold text-slate-900">
                              ${product.price.toLocaleString("es-AR")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row justify-end gap-3 print:hidden">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 hover:border-slate-300 font-bold text-slate-700 active:scale-95 transition-all duration-200"
          >
            Cerrar Ventana
          </button>
          <button
            onClick={onPrint}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-extrabold hover:shadow-lg active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Icons.Download />
            Imprimir o Guardar PDF
          </button>
        </div>
      </div>
    </div>
  );
}
