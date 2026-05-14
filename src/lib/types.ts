import type { Timestamp } from "firebase/firestore";

export type Specification = {
  name: string;
  value: string;
};

export type ColorVariant = {
  colorName: string;
  colorCode: string;
  images: string[];
  active: boolean;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string; // Represents the brand, e.g., "Apple"
  type?: string; // Represents the functional type, e.g., "Case" or "TWS"
  imageUrl: string;
  images?: string[];
  imageHint?: string;
  ratingText: string;
  videoUrl?: string;
  specifications?: Specification[];
  offer?: string;
  // Compatibility
  compatibleModels?: string[];
  // Coupon Fields
  couponCode?: string;
  couponDiscount?: string;
  showCoupon?: boolean;
  // Calculation fields
  couponDiscountType?: 'percentage' | 'fixed';
  couponDiscountValue?: number;
  // Color Variants
  colors?: ColorVariant[];
};

export type CartItem = {
  product: Product;
  quantity: number;
};

// Represents a user profile stored in Firestore
export type FirestoreUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  createdAt: Timestamp | string;
  updatedAt: Timestamp | string;
};

// Represents a single item within an order
export type OrderItem = {
  id: string;
  productId: string;
  quantity: number;
  priceAtPurchase: number;
  productName: string; // Denormalized for easy display
  productImageUrl: string; // Denormalized for easy display
};

// Represents a customer's order
export type Order = {
  id: string;
  userId: string;
  userEmail: string; // Denormalized for easy display in admin panel
  orderDate: Timestamp;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
  shippingAddress: string;
  items?: OrderItem[]; // Can be stored as a subcollection
  appliedCoupon?: string;
  discountAmount?: number;
};

// Represents a universal coupon code
export type Coupon = {
  id: string;
  couponCode: string;
  couponDiscount: string;
  description: string;
  active: boolean;
  createdAt?: Timestamp;
  // Internal calculation fields
  discountType: 'percentage' | 'fixed';
  discountValue: number;
};
