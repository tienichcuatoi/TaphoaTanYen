import React, { useState, useEffect } from 'react';
import { GOOGLE_SHEET_CSV_URL } from '../constants';
import { Product } from '../types';
import { fetchProductsFromSheet } from '../utils/sheet';
import ProductCard from './ProductCard';
import { Filter, Loader2, RefreshCw } from 'lucide-react';

const ProductCatalog: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Tất cả');
  const [categories, setCategories] = useState<string[]>(['Tất cả']);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProductsFromSheet(GOOGLE_SHEET_CSV_URL);
      
      if (data.length === 0) {
        setError('Không tìm thấy sản phẩm nào trong File Sheet hoặc cấu trúc File không đúng.');
      } else {
        setProducts(data);
        
        // Tự động trích xuất danh sách category từ dữ liệu
        const uniqueCats = Array.from(new Set(data.map(p => p.category))).filter(Boolean);
        setCategories(['Tất cả', ...uniqueCats]);
      }
    } catch (err) {
      setError('Có lỗi xảy ra khi tải dữ liệu. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filter products based on active category
  const filteredProducts = activeCategory === 'Tất cả' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="catalog" className="py-16 bg-gray-50 min-h-[600px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
            <span className="bg-shopee text-white p-1 rounded">HOT</span>
            Deal Hôm Nay
          </h2>

          {/* Category Tabs */}
          {!loading && !error && (
            <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 hide-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`
                    whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
                    ${activeCategory === cat 
                      ? 'bg-gray-900 text-white border-gray-900 shadow-md' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-900'
                    }
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-shopee animate-spin mb-4" />
            <p className="text-gray-500 animate-pulse">Đang tải dữ liệu mới nhất...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-red-100">
             <div className="bg-red-50 rounded-full p-4 inline-flex mb-4">
               <Filter className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Đã có lỗi xảy ra</h3>
            <p className="text-gray-500 mb-6">{error}</p>
            <button 
              onClick={loadData}
              className="inline-flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Thử lại
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && (
          filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-white rounded-full p-6 inline-flex mb-4">
                 <Filter className="w-10 h-10 text-gray-300" />
              </div>
              <p className="text-gray-500">Chưa có deal nào cho danh mục này.</p>
            </div>
          )
        )}

      </div>
    </section>
  );
};

export default ProductCatalog;