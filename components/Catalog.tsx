import React from 'react';
import { ArticuloZamac } from '../types';
import { ProductCard } from './ProductCard';
import { LayoutGrid } from 'lucide-react';

interface CatalogProps {
  products: ArticuloZamac[];
  onProductSelect: (id: string) => void;
  onClearFilter?: () => void;
}

export const Catalog: React.FC<CatalogProps> = ({ products, onProductSelect, onClearFilter }) => {

  if (products.length === 0) {
    return (
      <section className="w-full bg-white pb-24 min-h-[50vh] flex flex-col items-center justify-center">
        <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
          <LayoutGrid className="w-12 h-12 mb-4 text-zamac-darkGray" />
          <p className="text-lg">No encontramos productos que coincidan.</p>
          {onClearFilter && (
            <button
              onClick={onClearFilter}
              className="mt-4 text-amber-600 hover:underline text-sm font-medium"
            >
              Ver todo el catálogo
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white pb-24 min-h-screen animate-fade-in" id="catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Helper count */}
        <div className="mb-6 text-sm text-gray-500 text-right">
          {products.length} Artículos
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => onProductSelect(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};