import React from 'react';
import { ExternalLink, Phone, Mail, Facebook } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{CONTACT_INFO.brandName}</h3>
            <p className="text-gray-500 text-sm mb-4 max-w-sm">
              Chúng tôi tổng hợp các sản phẩm chất lượng với giá ưu đãi từ Shopee. 
              Giúp bạn mua sắm tiết kiệm và thông minh hơn.
            </p>
            
            <div className="flex flex-col gap-2 mb-4 text-sm text-gray-600">
               <div className="flex items-center gap-2">
                 <Phone className="w-4 h-4 text-shopee" />
                 <span>{CONTACT_INFO.phone}</span>
               </div>
               <div className="flex items-center gap-2">
                 <Mail className="w-4 h-4 text-shopee" />
                 <span>{CONTACT_INFO.email}</span>
               </div>
            </div>

            <div className="text-xs text-gray-400">
              © {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.
            </div>
          </div>

          <div className="md:text-right">
             <div className="p-4 bg-gray-50 rounded-lg inline-block text-left">
                <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-2">Disclaimer</h4>
                <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
                  Website chia sẻ các sản phẩm chất lượng với giá ưu đãi. 
                  Chúng tôi không trực tiếp bán hàng. Mọi giao dịch được thực hiện trên nền tảng Shopee.
                  <br className="mb-2"/>
                  Website không yêu cầu đăng nhập và không thu thập dữ liệu cá nhân của người dùng.
                </p>
             </div>
             
             <div className="mt-6 flex gap-4 justify-end">
               <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-shopee transition-colors flex items-center gap-1 text-sm">
                 <Facebook className="w-4 h-4" /> Facebook Fanpage
               </a>
             </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;