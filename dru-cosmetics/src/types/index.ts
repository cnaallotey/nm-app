export type ProductCategory = 'tools' | 'serums' | 'cleansers' | 'masks' | 'accessories' | 'all';

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  shortDescription: string;
  benefits: string[];
  howToUse: string[];
  skinType?: string;
  volumeOrSize?: string;
  price: number; // in GHS
  compareAtPrice?: number; // original price for discount badge
  category: Exclude<ProductCategory, 'all'>;
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  featured: boolean;
  badge?: string; // e.g. "Best Seller", "New", "Trending"
  rating?: number;
  reviewCount?: number;
  tags: string[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email?: string;
  deliveryAddress: string;
  city: string;
  region: string;
  deliveryNotes?: string;
  paymentMethod: 'manual_momo' | 'moolre_momo' | 'moolre_card' | 'paystack' | 'paystack_momo' | 'paystack_card' | 'cash_on_delivery';
  momoNetwork?: 'MTN' | 'TELECEL' | 'AT' | 'VODAFONE' | 'AIRTELTIGO';
  momoTransactionId?: string;
}

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'paid' | 'failed' | 'refunded';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: CustomerInfo;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  currency: 'GHS';
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: 'manual_momo' | 'moolre_momo' | 'moolre_card' | 'paystack' | 'paystack_momo' | 'paystack_card' | 'cash_on_delivery';
  momoTransactionId?: string;
  moolreReference?: string;
  moolreTxId?: string;
  paystackReference?: string;
  paystackAccessCode?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  orderId: string;
  orderNumber: string;
  paystackReference: string;
  paystackTxId?: string;
  amount: number;
  currency: 'GHS';
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  channel: 'MOBILE_MONEY' | 'CARD' | 'UNKNOWN';
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  network?: string;
  rawResponse?: Record<string, any>;
  createdAt: string;
}

export interface StoreStats {
  totalRevenue: number;
  totalOrders: number;
  paidOrders: number;
  pendingOrders: number;
  totalProducts: number;
}
