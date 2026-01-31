import React from 'react';
import { Product } from '../types';
import { ShoppingCart, Star, Tag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  // Format currency to VND
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  // Calculate discount percentage
  const discountPercent = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-2 right-2 bg-yellow-400 text-red-700 font-bold text-xs px-2 py-1 rounded-md shadow-sm">
            -{discountPercent}%
          </div>
        )}

        {/* Tags Overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.tags.map((tag, index) => {
            let bgClass = 'bg-gray-800';
            if (tag === 'Deal Hot') bgClass = 'bg-red-600';
            if (tag === 'Bán Chạy') bgClass = 'bg-orange-500';
            if (tag === 'Giảm Sâu') bgClass = 'bg-blue-600';
            
            return (
              <span key={index} className={`${bgClass} text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-wide`}>
                {tag}
              </span>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
           <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug group-hover:text-shopee transition-colors" title={product.name}>
            {product.name}
          </h3>
        </div>

        {/* Price Section */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-lg font-bold text-shopee">{formatCurrency(product.salePrice)}</span>
            <span className="text-xs text-gray-400 line-through">{formatCurrency(product.originalPrice)}</span>
          </div>

          <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
            {product.rating && (
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span>{product.rating}</span>
              </div>
            )}
            {product.soldCount && (
              <span>Đã bán {product.soldCount > 1000 ? `${(product.soldCount/1000).toFixed(1)}k` : product.soldCount}</span>
            )}
          </div>

          {/* CTA Button */}
          <a 
            href={product.affiliateLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full"
          >
            <button className="w-full bg-shopee hover:bg-shopee-dark text-white font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200">
              <ShoppingCart className="w-4 h-4" />
              Mua Ngay
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;