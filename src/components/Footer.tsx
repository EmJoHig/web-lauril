import React from "react";
import { useNavigate } from "react-router-dom";
import LaurilLogo from "./LaurilLogo";
import { Icons } from "./icons";
import { getWhatsAppGeneralLink } from "../utils/whatsapp";

type FooterProps = {
  onOpenPdf: () => void;
};

export default function Footer({ onOpenPdf }: FooterProps) {
  const navigate = useNavigate();

  const goTo = (path: string) => {
    navigate(path);
  };

  return (
    <footer id="contacto" className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div
              className="flex items-center space-x-3.5 cursor-pointer group"
              onClick={() => goTo("/")}
            >
              <LaurilLogo className="w-10 h-10 rounded-xl" />
              <span className="text-[2.16rem] font-black tracking-wider text-white block group-hover:text-red-500 transition-colors">
                Lauril
              </span>
            </div>
            <p className="text-[1.08rem] text-slate-400 leading-relaxed">
              Fábrica y Distribución de Artículos de Limpieza Profesional y Familiar en La Plata.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-[1.26rem] uppercase tracking-wider mb-4">
              Navegación
            </h4>
            <ul className="space-y-2 text-[1.08rem]">
              <li>
                <button
                  onClick={() => goTo("/")}
                  className="hover:text-white transition-colors duration-200 text-left"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => goTo("/#categorias")}
                  className="hover:text-white transition-colors duration-200 text-left"
                >
                  Categorías
                </button>
              </li>
              <li>
                <button
                  onClick={() => goTo("/catalogo")}
                  className="hover:text-white transition-colors duration-200 text-left"
                >
                  Catálogo de Productos
                </button>
              </li>
              <li>
                <button
                  onClick={() => goTo("/#beneficios")}
                  className="hover:text-white transition-colors duration-200 text-left"
                >
                  Nosotros
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPdf}
                  className="hover:text-white transition-colors duration-200 text-left underline"
                >
                  Descargar Lista
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-[1.08rem]">
            <h4 className="text-white font-bold text-[1.26rem] uppercase tracking-wider mb-4">
              Contacto e Información
            </h4>
            <div className="flex items-start gap-2 hover:text-slate-200 transition-colors">
              <span className="text-red-500 mt-0.5">📍</span>
              <div>
                <span className="text-slate-200 block font-bold">Dirección:</span>
                <span>Calle 60 entre 12 y 13, La Plata, Buenos Aires.</span>
              </div>
            </div>
            <div className="flex items-start gap-2 hover:text-slate-200 transition-colors">
              <span className="text-red-500 mt-0.5">📞</span>
              <div>
                <span className="text-slate-200 block font-bold">WhatsApp:</span>
                <span>+54 9 221 555-5555</span>
              </div>
            </div>
            <div className="flex items-start gap-2 hover:text-slate-200 transition-colors">
              <span className="text-red-500 mt-0.5">⏰</span>
              <div>
                <span className="text-slate-200 block font-bold">Horarios de Atención:</span>
                <span>Lunes a Sábado: 8:00 a 19:00 hs.</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-[1.26rem] uppercase tracking-wider mb-4">
              Zona de Entrega
            </h4>
            <p className="text-[1.08rem] text-slate-400 leading-relaxed mb-4">
              Realizamos repartos programados en todo el casco urbano de La Plata, Tolosa, Ringuelet, Los Hornos, Gonnet, City Bell y zonas aledañas. Consultá condiciones mínimas.
            </p>
            <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700 flex items-center gap-2 hover:bg-slate-700 hover:border-slate-600 transition-all duration-300">
              <span className="text-emerald-500 text-lg animate-pulse">🚚</span>
              <span className="text-[16px] text-slate-300 font-medium">
                Reparto rápido en La Plata
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[1.08rem] text-slate-500">
          <p>© 2026 Lauril. Todos los derechos reservados.</p>
          <p>Fábrica y Distribuidora Local de Confianza • La Plata.</p>
        </div>
      </div>
    </footer>
  );
}
