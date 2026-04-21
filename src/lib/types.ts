export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  imageHint?: string;
  ratingText: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
