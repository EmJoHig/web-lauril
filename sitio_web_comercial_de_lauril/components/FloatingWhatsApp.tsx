import React from "react";
import { Icons } from "./Icons";

type FloatingWhatsAppProps = {
  getWhatsAppGeneralLink: () => string;
};

export default function FloatingWhatsApp({
  getWhatsAppGeneralLink
}: FloatingWhatsAppProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={getWhatsAppGeneralLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block bg-emerald-500 text-white p-4 rounded-full shadow-2xl hover:bg-emerald-600 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group ring-pulse"
        aria-label="Contactar por WhatsApp"
      >
        <Icons.Whatsapp />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 font-extrabold text-xs uppercase tracking-wider whitespace-nowrap">
          ¿Dudas? Chateemos
        </span>
      </a>
    </div>
  );
}
