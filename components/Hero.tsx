import React from 'react';
import { SITE_CONFIG } from '../constants';
import { CheckCircle, Zap } from 'lucide-react';

interface HeroProps {
  onScrollToCatalog: () => void;
}

const Hero: React.FC<HeroProps> = ({ onScrollToCatalog }) => {
  return (
    <section className="relative bg-white overflow-hidden">
        {/* Background Decorative Blob */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-orange-50 blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-red-50 blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-32 lg:pb-24 text-center relative z-10">
        
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold mb-6 animate-fade-in-up">
          <CheckCircle className="w-3.5 h-3.5" />
          Link Sản Phẩm Chính Hãng
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
          Deal ngon mỗi ngày <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-shopee to-orange-500">
             Mua đúng giá, đúng chỗ
          </span>
        </h1>

        {/* Subtext */}
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10 leading-relaxed">
          {SITE_CONFIG.heroSubtitle}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onScrollToCatalog}
            className="w-full sm:w-auto px-8 py-4 bg-shopee hover:bg-shopee-dark text-white text-lg font-bold rounded-xl shadow-lg shadow-orange-200 transform transition hover:-translate-y-1 hover:shadow-xl flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5 fill-current" />
            {SITE_CONFIG.heroCta}
          </button>
        </div>
        
        {/* Small stats or features below CTA */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex justify-center gap-8 text-sm text-gray-500">
           <div className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-green-500"></span>
             Cập nhật 10 phút trước
           </div>
           <div className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-blue-500"></span>
             Đã kiểm duyệt giá
           </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;