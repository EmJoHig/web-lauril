import React, { useMemo, useState } from "react";
import { PRODUCTS_DATA } from "./src/data/products";
import type { CategoryCode } from "./src/data/categories";
import Header from "./sitio_web_comercial_de_lauril/components/Header";
import Footer from "./sitio_web_comercial_de_lauril/components/Footer";
import FloatingWhatsApp from "./sitio_web_comercial_de_lauril/components/FloatingWhatsApp";
import PdfModal from "./sitio_web_comercial_de_lauril/components/PdfModal";
import HomeView from "./sitio_web_comercial_de_lauril/views/HomeView";
import CatalogView from "./sitio_web_comercial_de_lauril/views/CatalogView";

const customStyles = `
  @keyframes floatBubble {
    0% {
      transform: translateY(115vh) translateX(0) scale(0.5);
      opacity: 0;
    }
    10% {
      opacity: 0.85;
    }
    50% {
      transform: translateY(50vh) translateX(25px) scale(1);
    }
    90% {
      opacity: 0.75;
    }
    100% {
      transform: translateY(-25vh) translateX(-25px) scale(1.4);
      opacity: 0;
    }
  }

  @keyframes pulseSoft {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.04);
    }
  }

  @keyframes ringPulse {
    0% {
      transform: scale(0.95);
      box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.8);
    }
    70% {
      transform: scale(1);
      box-shadow: 0 0 0 20px rgba(16, 185, 129, 0);
    }
    100% {
      transform: scale(0.95);
      box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
    }
  }

  @keyframes backgroundGradientShimmer {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes shine {
    100% {
      left: 125%;
    }
  }

  .bubble-item {
    position: absolute;
    bottom: -120px;
    background: radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.75), rgba(255, 210, 210, 0.25) 60%, rgba(220, 38, 38, 0.35));
    backdrop-filter: blur(0.5px);
    border: 1.5px solid rgba(255, 255, 255, 0.55);
    border-radius: 50%;
    pointer-events: none;
    box-shadow: inset -3px -3px 8px rgba(0,0,0,0.03), inset 3px 3px 10px rgba(255,255,255,0.9), 0 5px 12px rgba(239, 68, 68, 0.08);
    animation: floatBubble 12s infinite linear;
  }

  .pulse-soft {
    animation: pulseSoft 4s infinite ease-in-out;
  }

  .ring-pulse {
    animation: ringPulse 2.5s infinite ease-in-out;
  }

  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .shimmer-bg {
    background: linear-gradient(-45deg, #4c0519, #881337, #dc2626, #991b1b);
    background-size: 400% 400%;
    animation: backgroundGradientShimmer 15s ease infinite;
  }
`;

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryCode>("all");
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((prod) => {
      const matchesSearch =
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || prod.categoryCode === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const getWhatsAppProductLink = (prodName: string) => {
    const message = encodeURIComponent(
      `Hola Lauril, me gustaría consultar por el producto: ${prodName}. ¿Tienen stock disponible en fábrica?`
    );
    return `https://wa.me/5492213188915?text=${message}`;
  };

  const getWhatsAppGeneralLink = () => {
    const message = encodeURIComponent(
      "Hola Lauril, estoy visitando su catálogo web y quisiera hacer una consulta sobre los productos y envíos en La Plata."
    );
    return `https://wa.me/5492213188915?text=${message}`;
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const navigateTo = (page: string, anchorId: string | null = null) => {
    setCurrentPage(page);

    if (anchorId) {
      setTimeout(() => {
        const element = document.getElementById(anchorId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-red-600 selection:text-white transition-all duration-300">
      <style dangerouslySetInnerHTML={{ __html: customStyles }} />

      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        getWhatsAppGeneralLink={getWhatsAppGeneralLink}
      />

      {currentPage === "home" ? (
        <HomeView
          onNavigate={navigateTo}
          onSelectCategory={setSelectedCategory}
          onOpenPdf={() => setIsPdfModalOpen(true)}
          getWhatsAppGeneralLink={getWhatsAppGeneralLink}
        />
      ) : (
        <CatalogView
          filteredProducts={filteredProducts}
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          onSearchTermChange={setSearchTerm}
          onSelectCategory={setSelectedCategory}
          onResetFilters={resetFilters}
          onNavigate={navigateTo}
          getWhatsAppProductLink={getWhatsAppProductLink}
        />
      )}

      <Footer
        onNavigate={navigateTo}
        onOpenPdf={() => setIsPdfModalOpen(true)}
        getWhatsAppGeneralLink={getWhatsAppGeneralLink}
      />
      <FloatingWhatsApp getWhatsAppGeneralLink={getWhatsAppGeneralLink} />
      <PdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        onPrint={handlePrintPdf}
      />
    </div>
  );
}
