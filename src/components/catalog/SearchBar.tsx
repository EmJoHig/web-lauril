import React from "react";
import { Icons } from "../icons";

type SearchBarProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onReset: () => void;
};

export default function SearchBar({
  searchTerm,
  onSearchChange,
  onReset
}: SearchBarProps) {
  return (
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
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Ej: baja espuma, desengrasante, cloro, fragancias..."
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition duration-200"
            />
          </div>
        </div>

        <div className="w-full md:w-auto flex-shrink-0">
          <button
            onClick={onReset}
            className="w-full px-5 py-4 rounded-xl border border-slate-200 hover:border-red-300 hover:bg-red-50 text-slate-700 hover:text-red-600 font-extrabold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95"
          >
            Limpiar
          </button>
        </div>
      </div>
    </div>
  );
}
