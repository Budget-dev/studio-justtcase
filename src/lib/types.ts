export type Specification = {
  name: string;
  value: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  images?: string[];
  imageHint?: string;
  ratingText: string;
  videoUrl?: string;
  specifications?: Specification[];
  offer?: string;
  coupon?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
