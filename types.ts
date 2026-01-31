export interface Product {
  id: string;
  name: string;
  category: string;
  originalPrice: number;
  salePrice: number;
  imageUrl: string;
  affiliateLink: string;
  tags: string[];
  rating?: number;
  soldCount?: number;
}

export type Category = string;