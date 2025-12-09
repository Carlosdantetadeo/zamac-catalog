import React from 'react';
import { X } from 'lucide-react';
import { ArticuloZamac } from '../types';

interface ProductModalProps {
    product: ArticuloZamac;
    onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full text-zinc-900 relative overflow-hidden flex flex-col md:flex-row max-h-[90vh]">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white transition shadow-sm"
                >
                    <X className="w-6 h-6 text-zinc-900" />
                </button>

                {/* Image Section */}
                <div className="w-full md:w-1/2 bg-gray-100 flex items-center justify-center p-8">
                    <img
                        src={product.foto_url}
                        alt={product.nombre_articulo}
                        className="max-w-full max-h-full object-contain shadow-md rounded-sm"
                    />
                </div>

                {/* Details Section */}
                <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                    <div className="mb-6">
                        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-amber-600 bg-amber-50 rounded-full mb-3 uppercase">
                            {product.categoria}
                        </span>
                        <h2 className="text-3xl font-light text-zinc-900 mb-2">{product.nombre_articulo}</h2>
                        <p className="text-sm font-mono text-gray-400">SKU: {product.sku}</p>
                    </div>

                    <div className="prose text-gray-600">
                        <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-900 mb-2">Descripción</h3>
                        <p>{product.descripcion}</p>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-100 flex gap-4">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 border border-gray-300 text-gray-500 font-medium hover:bg-gray-50 transition uppercase tracking-widest text-xs"
                        >
                            Cerrar
                        </button>
                        <a
                            href={`https://wa.me/51906955989?text=Hola,%20quisiera%20cotizar%20el%20producto:%20${product.nombre_articulo}%20(SKU:%20${product.sku})`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-[2] flex items-center justify-center py-3 bg-zinc-900 text-white font-medium hover:bg-amber-600 transition uppercase tracking-widest text-xs shadow-lg"
                        >
                            Solicitar Cotización
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
