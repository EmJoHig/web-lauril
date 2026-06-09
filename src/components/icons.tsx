import React from "react";

export const Icons = {
  Whatsapp: () => (
    <svg
      className="w-[22px] h-[22px] shrink-0 transition-transform duration-300 group-hover:scale-110"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.8 19.2 4 20l.8-3.6A8 8 0 1 1 7.8 19.2Z" />
      <path d="M9.1 8.8c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.6 1.4c.1.3.1.5-.1.7l-.5.6c.8 1.3 1.8 2.3 3.1 3.1l.7-.5c.2-.2.5-.2.7-.1l1.3.6c.3.1.4.3.4.6v.5c0 .3-.1.6-.4.8-.5.4-1.1.6-1.8.5-3.2-.5-6.1-3.4-6.6-6.6-.1-.7.1-1.2.5-1.6Z" />
    </svg>
  ),
  Search: () => (
    <svg
      className="w-5 h-5 text-slate-400 group-hover:text-red-600 transition-colors"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth="2.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  ),
  Download: () => (
    <svg
      className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-0.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth="2.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  ),
  Truck: () => (
    <svg
      className="w-6 h-6 text-red-600 transition-all duration-500 group-hover:translate-x-2.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10M13 8h7l4 4v4H13"
      />
    </svg>
  ),
  Star: () => (
    <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  )
};
