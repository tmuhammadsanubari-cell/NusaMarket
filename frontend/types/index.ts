// ============================================
// NusaMarket — TypeScript Type Definitions
// ============================================

// ---- Enums ----
export type UserRole = "BUYER" | "SELLER" | "ADMIN";
export type ProductCondition = "NEW" | "USED";
export type OrderStatus =
  | "PENDING_PAYMENT"
  | "PAID"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "COMPLETED"
  | "CANCELLED";

// ---- User ----
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar_url?: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: "BUYER" | "SELLER";
}

export interface LoginPayload {
  email: string;
  password: string;
}

// ---- Store ----
export interface Store {
  id: string;
  seller_id: string;
  name: string;
  slug: string;
  description?: string | null;
  logo_url?: string | null;
  banner_url?: string | null;
  is_active: boolean;
  created_at: string;
  seller?: User;
  products?: Product[];
  _count?: {
    products: number;
    orders: number;
  };
}

// ---- Category ----
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon_url?: string | null;
  parent_id?: string | null;
  children?: Category[];
}

// ---- Product ----
export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  is_primary: boolean;
  sort_order: number;
}

export interface Product {
  id: string;
  store_id: string;
  category_id: string;
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  stock: number;
  condition: ProductCondition;
  average_rating: number;
  review_count: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  images: ProductImage[];
  store?: Store;
  category?: Category;
}

// ---- Cart ----
export interface CartItem {
  id: string;
  buyer_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  product: Product;
}

export interface CartGroup {
  store: Store;
  items: CartItem[];
  subtotal: number;
}

// ---- Order ----
export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
  product?: Product;
}

export interface Order {
  id: string;
  buyer_id: string;
  store_id: string;
  order_number: string;
  status: OrderStatus;
  total_amount: number;
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postal_code: string;
  tracking_number?: string | null;
  courier_name?: string | null;
  midtrans_order_id?: string | null;
  payment_method?: string | null;
  paid_at?: string | null;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
  store?: Store;
  buyer?: User;
}

// ---- Review ----
export interface Review {
  id: string;
  buyer_id: string;
  product_id: string;
  order_item_id: string;
  rating: number;
  comment?: string | null;
  created_at: string;
  buyer?: User;
}

// ---- Wishlist ----
export interface WishlistItem {
  id: string;
  buyer_id: string;
  product_id: string;
  created_at: string;
  product: Product;
}

// ---- API Response ----
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

// ---- Pagination ----
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    total_pages: number;
  };
}

// ---- Filters ----
export interface ProductFilters {
  search?: string;
  category?: string;
  min_price?: number;
  max_price?: number;
  condition?: ProductCondition;
  min_rating?: number;
  sort_by?: "newest" | "price_low" | "price_high" | "rating" | "best_selling";
  page?: number;
  limit?: number;
}

// ---- Checkout ----
export interface ShippingAddress {
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postal_code: string;
}

// ---- Admin Stats ----
export interface AdminStats {
  total_users: number;
  total_stores: number;
  total_products: number;
  total_orders_today: number;
  total_revenue_month: number;
}
