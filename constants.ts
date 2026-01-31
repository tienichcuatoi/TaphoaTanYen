import { Product } from './types';

export const CONTACT_INFO = {
  brandName: "Tân Yến Shop",
  facebook: "https://web.facebook.com/tienich167/",
  phone: "0981602458",
  email: "phongkhamngoctan@gmail.com"
};

// Link Google Sheet đã được chuyển sang định dạng CSV để dễ xử lý
export const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJdxzZ06u1E3hYACBRvxmmvBWZC25BtttjUKPKsjwAaHJpBXnXzvA3Xj_hMUU5CqVTs-dbN0hIedgU/pub?gid=0&single=true&output=csv";

// Không còn dùng danh sách tĩnh (PRODUCTS) và danh mục tĩnh (CATEGORIES) ở đây nữa.
// Chúng sẽ được load trực tiếp từ Sheet.
export const SITE_CONFIG = {
  heroTitle: "Deal ngon mỗi ngày – Mua đúng giá, đúng chỗ",
  heroSubtitle: "Tổng hợp các sản phẩm giảm giá sâu, chính hãng trên Shopee. Cập nhật liên tục 24/7.",
  heroCta: "Xem deal hot hôm nay",
};