import React from "react";
import { CATEGORIES, type CategoryCode } from "../../data/categories";

type CategoryChipsProps = {
  selectedCategory: CategoryCode;
  onSelectCategory: (category: CategoryCode) => void;
};

export default function CategoryChips({
  selectedCategory,
  onSelectCategory
}: CategoryChipsProps) {
  return (
    <div className="flex max-w-full flex-wrap gap-2.5 pb-2 sm:justify-end">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.code}
          onClick={() => onSelectCategory(cat.code)}
          className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all duration-300 ${
            selectedCategory === cat.code
              ? "bg-red-600 text-white border-red-600 shadow-md scale-105"
              : "bg-white text-slate-600 border-slate-200 hover:border-red-300 hover:text-red-600"
          }`}
        >
          <span>{cat.icon}</span>
          <span className="whitespace-nowrap">{cat.name}</span>
        </button>
      ))}
    </div>
  );
}
