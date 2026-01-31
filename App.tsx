import React from 'react';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import Features from './components/Features';
import Footer from './components/Footer';
import { CONTACT_INFO } from './constants';
import { Phone, Mail, Facebook } from 'lucide-react';

const App: React.FC = () => {
  const scrollToCatalog = () => {
    const catalogSection = document.getElementById('catalog');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen flex flex-col font-sans">
      {/* Top Bar - Contact Info */}
      <div className="bg-gray-900 text-white py-2 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-1.5 hover:text-shopee transition-colors">
              <Phone className="w-3.5 h-3.5" /> 
              <span>Hotline: {CONTACT_INFO.phone}</span>
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-1.5 hover:text-shopee transition-colors">
              <Mail className="w-3.5 h-3.5" /> 
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>
          <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-shopee transition-colors">
            <Facebook className="w-3.5 h-3.5" /> 
            <span>Fanpage Facebook</span>
          </a>
        </div>
      </div>

      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
           <div className="font-bold text-2xl tracking-tighter text-shopee">
             TânYến<span className="text-gray-900">Shop</span>.
           </div>
           <button 
             onClick={scrollToCatalog}
             className="text-sm font-medium text-gray-600 hover:text-shopee transition-colors"
            >
             Xem Deal Hôm Nay
           </button>
        </div>
      </nav>

      <Hero onScrollToCatalog={scrollToCatalog} />
      <ProductCatalog />
      <Features />
      <Footer />
    </main>
  );
};

export default App;