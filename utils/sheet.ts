import { Product } from '../types';

// Hàm làm sạch giá tiền (VD: "100.000 đ" -> 100000)
const parsePrice = (priceStr: string): number => {
  if (!priceStr) return 0;
  // Loại bỏ tất cả ký tự không phải số
  const cleanStr = priceStr.replace(/[^0-9]/g, '');
  return parseInt(cleanStr, 10) || 0;
};

// Hàm xử lý số lượng đã bán (VD: "1.2k" -> 1200, "100" -> 100)
const parseSold = (soldStr: string): number => {
  if (!soldStr) return 0;
  const lower = soldStr.toLowerCase().trim();
  
  // Nếu có chữ 'k', xử lý theo dạng nghìn (VD: 1.2k, 1,5k)
  if (lower.includes('k')) {
    // Giữ lại số, dấu chấm, dấu phẩy
    let numStr = lower.replace(/[^0-9.,]/g, '');
    // Chuyển dấu phẩy thành dấu chấm để parse float
    numStr = numStr.replace(',', '.');
    const val = parseFloat(numStr);
    return Math.floor((isNaN(val) ? 0 : val) * 1000);
  }

  // Nếu không có k, dùng logic parse số thông thường (loại bỏ ký tự lạ)
  return parsePrice(soldStr);
};

// Robust CSV Parser
const parseCSV = (text: string): string[][] => {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Escaped quote ("") inside quotes
        currentCell += '"';
        i++;
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // End of cell
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      // End of row
      if (char === '\r' && nextChar === '\n') i++; // Handle CRLF
      
      // Only push if row has content
      if (currentRow.length > 0 || currentCell.length > 0) {
        currentRow.push(currentCell.trim());
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }
  // Push last row if exists
  if (currentRow.length > 0 || currentCell.length > 0) {
    currentRow.push(currentCell.trim());
    rows.push(currentRow);
  }
  return rows;
};

export const fetchProductsFromSheet = async (url: string): Promise<Product[]> => {
  try {
    const response = await fetch(url);
    const text = await response.text();

    // Check if it's HTML (error page or wrong export format)
    if (text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
      console.error("Got HTML instead of CSV. Check Sheet permissions or URL.");
      throw new Error("Link Sheet trả về HTML thay vì CSV.");
    }

    const rows = parseCSV(text);

    // Giả sử dòng đầu tiên là Header
    if (rows.length < 2) return [];

    const headers = rows[0].map(h => h.toLowerCase());
    console.log("Detected Headers:", headers);
    
    // Hàm tìm vị trí cột linh hoạt
    const findIndex = (keywords: string[], excludeIdx: number = -1) => {
      return headers.findIndex((h, idx) => 
        idx !== excludeIdx && keywords.some(k => h.includes(k))
      );
    };

    // 1. Tên (Bắt buộc)
    let nameIdx = findIndex(['tên', 'name', 'sản phẩm', 'product', 'tiêu đề', 'title']);
    
    // 2. Giá Gốc (Optional)
    let originalPriceIdx = findIndex(['giá gốc', 'gốc', 'niêm yết', 'market', 'original']);
    
    // 3. Giá Bán (Bắt buộc) - Tránh cột giá gốc
    let salePriceIdx = findIndex(['giá bán', 'giá', 'price', 'sale', 'tiền', 'ưu đãi', 'vnđ'], originalPriceIdx);

    // 4. Ảnh (Optional)
    let imageIdx = findIndex(['ảnh', 'image', 'hình', 'photo', 'img']);
    
    // 5. Link (Optional - nhưng quan trọng)
    let linkIdx = findIndex(['link', 'url', 'mua', 'shopee', 'liên kết']);

    // 6. Danh mục (Optional)
    let categoryIdx = findIndex(['danh mục', 'loại', 'category', 'nhóm']);

    // 7. Tags (Optional)
    let tagsIdx = findIndex(['tag', 'nhãn', 'note', 'ghi chú']);

    // 8. Đã bán (Optional)
    let soldIdx = findIndex(['đã bán', 'lượt bán', 'sold', 'sales', 'bán', 'quantity']);

    console.log("Column Mapping:", { nameIdx, originalPriceIdx, salePriceIdx, imageIdx, linkIdx, soldIdx });

    // Fallback Logic: Nếu không tìm thấy cột dựa trên tên header, đoán vị trí cột dựa trên thứ tự phổ biến
    // Thứ tự phổ biến: STT | Tên | Ảnh | Link | Giá Gốc | Giá Bán | ...
    
    if (nameIdx === -1) nameIdx = 0; // Mặc định cột A là tên
    
    // Nếu không tìm thấy cột giá bán, thử các cột có khả năng là giá (thường là cột 3, 4, 5)
    if (salePriceIdx === -1) {
       // Nếu header có chữ "giá" chung chung mà ta chưa catch được
       const anyPrice = headers.findIndex((h, i) => i !== originalPriceIdx && h.includes('giá'));
       salePriceIdx = anyPrice > -1 ? anyPrice : (headers.length > 4 ? 4 : 2);
    }

    if (linkIdx === -1) linkIdx = headers.length > 3 ? 3 : 1;
    if (imageIdx === -1) imageIdx = headers.length > 2 ? 2 : -1;


    const products: Product[] = rows.slice(1).map((row, index) => {
      // Helper to safely get value
      const getVal = (idx: number) => (idx > -1 && row[idx] ? row[idx] : '');
      const getNum = (idx: number) => parsePrice(getVal(idx));

      // Skip invalid rows (không có tên)
      if (!getVal(nameIdx)) return null;

      const salePrice = getNum(salePriceIdx);
      // Nếu không có giá gốc, dùng giá bán * 1.25 làm giả lập
      const originalPrice = originalPriceIdx > -1 ? getNum(originalPriceIdx) : (salePrice > 0 ? salePrice * 1.25 : 0);

      // Nếu giá bán = 0, có thể do parse lỗi hoặc free, vẫn hiển thị nhưng check kỹ
      if (salePrice === 0 && originalPrice === 0) return null; 

      return {
        id: `sheet-${index}`,
        name: getVal(nameIdx),
        category: categoryIdx > -1 ? getVal(categoryIdx) : 'Sản phẩm Hot',
        originalPrice: originalPrice,
        salePrice: salePrice,
        imageUrl: imageIdx > -1 ? getVal(imageIdx) : 'https://placehold.co/400x400?text=No+Image',
        affiliateLink: linkIdx > -1 ? getVal(linkIdx) : '#',
        tags: tagsIdx > -1 ? getVal(tagsIdx).split(',').map(t => t.trim()) : [],
        rating: 5,
        soldCount: soldIdx > -1 ? parseSold(getVal(soldIdx)) : 0,
      };
    }).filter(p => p !== null) as Product[];

    return products;
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu:", error);
    return [];
  }
};