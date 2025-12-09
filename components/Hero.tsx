import React, { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { MOCK_DB } from '../constants';

export const Hero: React.FC = () => {
  const videoUrls = MOCK_DB.empresa_info.video_hero_urls;
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prev) => (prev + 1) % videoUrls.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [videoUrls]);
  const handleScrollToCatalog = () => {
    // Scroll past the hero
    const navHeight = 120; // Approx height of sticky header
    const catalogSection = document.getElementById('catalog-start');
    if (catalogSection) {
      const top = catalogSection.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-[90vh] flex flex-col items-center justify-center text-white overflow-hidden bg-black">

      {/* Video Background */}
      {/* Video Carousel Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <div className="absolute inset-0 bg-black/50 z-20 pointer-events-none" /> {/* Overlay */}

        {videoUrls.map((url, index) => (
          <div
            key={url}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out
                    ${currentVideoIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}
                `}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={url} type="video/mp4" />
            </video>
          </div>
        ))}
      </div>

      <div className="relative z-20 text-center px-4 animate-fade-in-up flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-6 text-white drop-shadow-lg">
          Detalles que <br className="hidden md:block" /> diferencian una marca
        </h1>
        <p className="text-sm md:text-base tracking-[0.3em] uppercase text-zinc-300 mb-12 max-w-lg mx-auto border-t border-b border-white/20 py-4">
          ZAMAC Insumos Metálicos
        </p>

        <button
          onClick={handleScrollToCatalog}
          className="group relative px-10 py-4 bg-white text-black text-sm font-bold tracking-[0.2em] uppercase hover:bg-amber-600 hover:text-white transition-all duration-500 ease-out overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Explorar Colección
          </span>
        </button>
      </div>
    </section>
  );
};