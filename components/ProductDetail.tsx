import React, { useEffect } from 'react';
import { ArticuloZamac } from '../types';
import { ArrowLeft, MessageCircle, Check } from 'lucide-react';

interface ProductDetailProps {
  product: ArticuloZamac;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappMessage = encodeURIComponent(
    `Hola, estoy interesado en cotizar el siguiente artículo de ZAMAC:\n\n*${product.nombre}*\nSKU: ${product.sku}\nCategoria: ${product.categoria}`
  );

  return (
    <div className="min-h-screen bg-white animate-fade-in">
      {/* Navigation */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <button 
            onClick={onBack}
            className="flex items-center text-zamac-darkGray hover:text-zamac-black transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Volver al Catálogo</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left: Image (Hero-like) */}
          <div className="w-full lg:w-3/5">
            <div className="aspect-square w-full bg-zamac-gray rounded-sm overflow-hidden relative shadow-sm">
               <img 
                 src={product.foto_url} 
                 alt={product.nombre} 
                 className="w-full h-full object-cover"
               />
            </div>
          </div>

          {/* Right: Details */}
          <div className="w-full lg:w-2/5 flex flex-col">
            <div className="mb-2">
              <span className="text-zamac-gold font-bold tracking-widest text-sm uppercase">
                {product.categoria}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-serif font-medium text-zamac-black mb-4">
              {product.nombre}
            </h1>

            <div className="inline-block bg-zamac-gray px-3 py-1 rounded text-xs text-zamac-darkGray font-mono mb-8 self-start">
              SKU: {product.sku}
            </div>

            <div className="prose prose-sm text-zamac-darkGray mb-8 leading-relaxed">
              <p>{product.descripcion}</p>
            </div>

            {/* Finishes / Variants */}
            <div className="mb-10">
              <h3 className="text-sm font-semibold text-zamac-black mb-4">Acabados Disponibles</h3>
              <div className="flex flex-wrap gap-3">
                {product.variantes_acabado.map((acabado) => (
                  <span 
                    key={acabado}
                    className="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-zamac-black hover:border-zamac-gold transition-colors cursor-default"
                  >
                    <div className="w-2 h-2 rounded-full bg-zamac-gold mr-2 opacity-50"></div>
                    {acabado}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto pt-6 border-t border-gray-100">
               <a 
                 href={`https://wa.me/?text=${whatsappMessage}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-full flex items-center justify-center bg-zamac-black text-white px-8 py-4 rounded-sm hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl group"
               >
                 <MessageCircle className="w-5 h-5 mr-3 group-hover:animate-bounce" />
                 <span className="font-medium tracking-wide">Solicitar Cotización</span>
               </a>
               <p className="text-center text-xs text-gray-400 mt-4">
                 Atención personalizada inmediata vía WhatsApp.
               </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};