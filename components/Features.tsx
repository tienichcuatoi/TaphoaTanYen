import React from 'react';
import { ShieldCheck, TrendingDown, RefreshCcw } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-shopee" />,
      title: "Link Chính Hãng",
      desc: "Chỉ chọn lọc các shop Mall hoặc Shop Yêu Thích+ uy tín."
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-shopee" />,
      title: "Không Tăng Giá",
      desc: "Giá hiển thị là giá thật sau khi đã áp mã giảm giá."
    },
    {
      icon: <RefreshCcw className="w-8 h-8 text-shopee" />,
      title: "Cập Nhật Hằng Ngày",
      desc: "Đội ngũ săn deal update liên tục, hết hàng là ẩn ngay."
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900">Tại sao nên săn deal tại đây?</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-2xl hover:bg-orange-50 transition-colors duration-300">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;