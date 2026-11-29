export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  tags: string[];
  images: string[];
  colors: string[];
  sizes?: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  featured?: boolean;
  isNew?: boolean;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest" | "rating";
