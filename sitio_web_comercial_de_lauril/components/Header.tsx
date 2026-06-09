import React, { useState } from "react";
import LaurilLogo from "./LaurilLogo";
import { Icons } from "./Icons";

type HeaderProps = {
  currentPage: string;
  onNavigate: (page: string, anchorId?: string | null) => void;
  getWhatsAppGeneralLink: () => string;
};

export default function Header({
  currentPage,
  onNavigate,
  getWhatsAppGeneralLink
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (page: string, anchorId?: string | null) => {
    setIsMobileMenuOpen(false);
    onNavigate(page, anchorId ?? null);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.04)] border-b border-slate-100/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div
            className="flex items-center space-x-3.5 cursor-pointer group"
            onClick={() => handleNavigate("home")}
          >
            <LaurilLogo className="w-12 h-12 shadow-md rounded-2xl" />
            <div>
              <span className="text-3xl font-black tracking-wider text-slate-900 block transition-all duration-300 group-hover:text-red-600 select-none">
                Lauril
              </span>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8 text-[14px] font-bold text-slate-600 uppercase tracking-wider">
            <button
              onClick={() => handleNavigate("home")}
              className={`py-2 transition-all duration-300 hover:text-red-600 hover:translate-y-[-1px] ${
                currentPage === "home"
                  ? "text-red-600 border-b-2 border-red-600"
                  : ""
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => handleNavigate("home", "categorias")}
              className="py-2 transition-all duration-300 hover:text-red-600 hover:translate-y-[-1px]"
            >
              Categorías
            </button>
            <button
              onClick={() => handleNavigate("catalog")}
              className={`py-2 transition-all duration-300 hover:text-red-600 hover:translate-y-[-1px] ${
                currentPage === "catalog"
                  ? "text-red-600 border-b-2 border-red-600"
                  : ""
              }`}
            >
              Productos
            </button>
            <button
              onClick={() => handleNavigate("home", "beneficios")}
              className="py-2 transition-all duration-300 hover:text-red-600 hover:translate-y-[-1px]"
            >
              Nosotros
            </button>
            <button
              onClick={() => handleNavigate("home", "contacto")}
              className="py-2 transition-all duration-300 hover:text-red-600 hover:translate-y-[-1px]"
            >
              Contacto
            </button>
          </nav>

          <div className="hidden md:block">
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center bg-gradient-to-r from-red-600 to-rose-700 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg shadow-red-600/10 hover:shadow-red-600/25 hover:scale-105 active:scale-95 transition-all duration-300 text-sm gap-2"
            >
              <Icons.Whatsapp />
              Pedir por WhatsApp
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="text-slate-700 hover:text-red-600 focus:outline-none p-2 rounded-lg transition-colors duration-200"
              aria-label="Abrir menú"
            >
              <svg
                className="w-6 h-6 transition-transform duration-300 hover:scale-110"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M6 18L18 6"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-4 pb-6 space-y-2.5 shadow-xl absolute top-20 left-0 w-full z-50 animate-fade-in-down">
          <button
            onClick={() => handleNavigate("home")}
            className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-red-600 font-bold transition-all duration-200 uppercase tracking-wider text-xs"
          >
            Inicio
          </button>
          <button
            onClick={() => handleNavigate("home", "categorias")}
            className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-red-600 font-bold transition-all duration-200 uppercase tracking-wider text-xs"
          >
            Categorías
          </button>
          <button
            onClick={() => handleNavigate("catalog")}
            className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-red-600 font-bold transition-all duration-200 uppercase tracking-wider text-xs"
          >
            Productos
          </button>
          <button
            onClick={() => handleNavigate("home", "beneficios")}
            className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-red-600 font-bold transition-all duration-200 uppercase tracking-wider text-xs"
          >
            Nosotros
          </button>
          <button
            onClick={() => handleNavigate("home", "contacto")}
            className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-red-600 font-bold transition-all duration-200 uppercase tracking-wider text-xs"
          >
            Contacto
          </button>
          <div className="pt-2 px-4">
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-gradient-to-r from-red-600 to-rose-700 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-md text-center gap-2 hover:from-red-500 hover:to-rose-600 active:scale-95 transition-all duration-200"
            >
              <Icons.Whatsapp />
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
