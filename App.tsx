import React, { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Catalog } from './components/Catalog';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
// Note: services/supabaseService acts as the backend connector
import { getArticulos, getArticuloById } from './services/supabaseService';
import { ArticuloZamac } from './types';

// Loading Component
const Loading: React.FC = () => (
  <div className="h-screen w-full flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-gray-100 border-t-zinc-900 rounded-full animate-spin"></div>
      <p className="text-xs uppercase tracking-widest text-gray-400">Cargando Catálogo...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  // Data State
  const [products, setProducts] = useState<ArticuloZamac[]>([]);
  const [loading, setLoading] = useState(true);

  // UI State
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Fetch Data
  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const items = await getArticulos();
        setProducts(items);
      } catch (error) {
        console.error("Failed to load catalog", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  // Compute Categories
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.categoria).filter(Boolean));
    return Array.from(cats).sort();
  }, [products]);

  // Set initial category when products load
  useEffect(() => {
    if (!activeCategory && categories.length > 0) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  // Filter Products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = product.categoria === activeCategory;

      const term = searchTerm.toLowerCase();
      const matchesSearch = !term || (
        (product.nombre_articulo?.toLowerCase().includes(term)) ||
        (product.sku?.toLowerCase().includes(term)) ||
        (product.categoria?.toLowerCase().includes(term))
      );

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchTerm]);

  // Handlers
  const handleProductSelect = (id: string) => {
    setSelectedProductId(id);
  };

  const handleCloseModal = () => {
    setSelectedProductId(null);
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (categories.length > 0) setActiveCategory(categories[0]);
    setSearchTerm('');
  };

  if (loading) return <Loading />;

  // Get selected product object for modal
  const selectedProduct = selectedProductId
    ? products.find(p => p.id === selectedProductId)
    : null;

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-amber-100 selection:text-amber-900">

      {/* 1. Hero Section */}
      <Hero />

      {/* Anchor for sticky header logic if needed, visually this separates hero from catalog */}
      <div id="catalog-start"></div>

      {/* 2. Sticky Header with Filters */}
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLogoClick={handleLogoClick}
        categories={categories}
        activeCategory={activeCategory}
        onCategorySelect={setActiveCategory}
      />

      {/* 3. Catalog Grid */}
      <main className="bg-gray-50/30 min-h-screen">
        <Catalog
          products={filteredProducts}
          onProductSelect={handleProductSelect}
          onClearFilter={() => {
            if (categories.length > 0) setActiveCategory(categories[0]);
            setSearchTerm('');
          }}
        />
      </main>

      {/* 4. Footer (Simple) */}
      <footer className="py-12 bg-white border-t border-gray-100 text-center">
        {/* Logistics Block */}
        {/* Logistics Block */}
        <div className="max-w-4xl mx-auto mb-16 px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

            {/* Global Logistics */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-zinc-900">
                {/* Truck Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></svg>
              </div>
              <h3 className="text-zinc-800 font-serif text-lg mb-2">Logística Global</h3>
              <p className="text-gray-500 font-light text-sm max-w-xs leading-relaxed">
                Nos encargamos de hacer llegar tu carga a destino. Consulta con nosotros sobre envíos internacionales.
              </p>
            </div>

            {/* Flexible Volume */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-zinc-900">
                {/* Package Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4 7.55 4.24" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.29 7 12 12 20.71 7" /><line x1="12" x2="12" y1="22" y2="12" /></svg>
              </div>
              <h3 className="text-zinc-800 font-serif text-lg mb-2">Volumen Flexible</h3>
              <p className="text-gray-500 font-light text-sm max-w-xs leading-relaxed">
                Trabajamos volúmenes pequeños y grandes producciones para adaptarnos a tus necesidades.
              </p>
            </div>

          </div>
        </div>

        <p className="text-sm text-gray-400 mb-2">Lima, Perú | Tel: +51 906 955 989 | Email: zamac@clarocomunica.com</p>
        <p className="text-sm text-gray-400">© 2024 ZAMAC Insumos Metálicos. Todos los derechos reservados.</p>
      </footer>

      {/* Floating WhatsApp Button */}
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/51906955989?text=Hola,%20me%20gustaría%20obtener%20más%20información%20sobre%20sus%20insumos%20metálicos."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full shadow-lg transition-transform hover:scale-105 duration-300 flex items-center gap-2 animate-pulse-slow"
        aria-label="Contactar por WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
        <span className="font-bold text-sm tracking-wide">COTIZAR AHORA</span>
      </a>

      {/* 5. Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default App;