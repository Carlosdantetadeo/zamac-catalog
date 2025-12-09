import React from 'react';
import { Search, X } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onLogoClick: () => void;
  categories: string[];
  activeCategory: string;
  onCategorySelect: (category: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchTerm,
  onSearchChange,
  onLogoClick,
  categories,
  activeCategory,
  onCategorySelect
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TOP ROW: Logo and Search */}
        <div className="h-16 flex items-center justify-between gap-4 border-b border-gray-100">
          {/* Logo */}
          <div
            onClick={onLogoClick}
            className="cursor-pointer flex-shrink-0"
          >
            <h1 className="text-2xl font-bold tracking-widest text-zinc-900 border-2 border-zinc-900 px-2 py-1">
              ZAMAC
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-auto sm:ml-auto sm:mr-0">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400 group-focus-within:text-amber-600 transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-10 py-2 border border-transparent bg-gray-100 rounded-none text-sm focus:ring-1 focus:ring-amber-600 focus:bg-white focus:border-amber-600 transition-all placeholder-gray-500 text-zinc-900"
                placeholder="Buscar SKU o Nombre..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                >
                  <X className="h-4 w-4 text-gray-400 hover:text-zinc-900" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Category Filters (Scrollable) */}
        <div className="py-3 cursor-grab active:cursor-grabbing overflow-x-auto scrollbar-hide">
          <div className="flex items-center space-x-1 sm:space-x-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategorySelect(cat)}
                className={`
                      px-4 py-1.5 text-xs sm:text-sm font-medium uppercase tracking-wider transition-all duration-200 border border-transparent rounded-sm whitespace-nowrap
                      ${activeCategory === cat
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-zinc-600 bg-gray-50 hover:bg-gray-100'}
                    `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};