import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import PdfModal from "./components/PdfModal";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import useScrollToHash from "./hooks/useScrollToHash";

function AppContent() {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  useScrollToHash();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-red-600 selection:text-white transition-all duration-300">
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenPdf={() => setIsPdfModalOpen(true)} />}
          />
          <Route path="/catalogo" element={<CatalogPage />} />
        </Routes>
      </main>
      <Footer onOpenPdf={() => setIsPdfModalOpen(true)} />
      <FloatingWhatsApp />
      <PdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        onPrint={() => window.print()}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
