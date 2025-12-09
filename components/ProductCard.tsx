import React, { useState } from 'react';
import { ArticuloZamac } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: ArticuloZamac;
  onClick: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (imageError) return null;

  return (
    <div
      className="group cursor-pointer flex flex-col h-full"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative w-full aspect-square overflow-hidden bg-zamac-gray mb-4 rounded-sm">
        {imageError ? (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
            Sin Imagen
          </div>
        ) : (
          <img
            src={product.foto_url}
            alt={product.nombre_articulo}
            onError={() => setImageError(true)}
            className={`
              w-full h-full object-cover transition-transform duration-700 ease-out
              ${isHovered ? 'scale-110' : 'scale-100'}
            `}
          />
        )}

        {/* Subtle Hover Overlay */}
        <div className={`
          absolute inset-0 bg-black/5 transition-opacity duration-300
          ${isHovered ? 'opacity-100' : 'opacity-0'}
        `} />

        {/* Quick View Action */}
        <div className={`
          absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg transform transition-all duration-300
          ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
        `}>
          <Plus className="w-5 h-5 text-zamac-black" />
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-start">
          <span className="text-xs text-zamac-gold uppercase tracking-wider font-semibold mb-1">
            {product.categoria}
          </span>
          <span className="text-[10px] text-zamac-darkGray bg-zamac-gray px-1.5 py-0.5 rounded">
            {product.sku}
          </span>
        </div>
        <h4 className="text-base font-medium text-zamac-black group-hover:text-zamac-gold transition-colors line-clamp-2">
          {product.nombre_articulo}
        </h4>

      </div>
    </div>
  );
};