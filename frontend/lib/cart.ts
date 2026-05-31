import { create } from "zustand";
import api from "@/lib/api";
import type { CartItem, CartGroup } from "@/types";

interface CartState {
  items: CartItem[];
  isLoading: boolean;
  cartGroups: CartGroup[];
  totalItems: number;
  totalPrice: number;

  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => void;
}

function groupCartItems(items: CartItem[]): CartGroup[] {
  const groups: Record<string, CartGroup> = {};

  for (const item of items) {
    const storeId = item.product.store_id;
    if (!groups[storeId]) {
      groups[storeId] = {
        store: item.product.store!,
        items: [],
        subtotal: 0,
      };
    }
    groups[storeId].items.push(item);
    groups[storeId].subtotal += item.product.price * item.quantity;
  }

  return Object.values(groups);
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isLoading: false,
  cartGroups: [],
  totalItems: 0,
  totalPrice: 0,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get("/cart");
      const items = data.data as CartItem[];
      const cartGroups = groupCartItems(items);
      const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      set({ items, cartGroups, totalItems, totalPrice, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    await api.post("/cart", { product_id: productId, quantity });
    await get().fetchCart();
  },

  updateQuantity: async (itemId, quantity) => {
    await api.put(`/cart/${itemId}`, { quantity });
    await get().fetchCart();
  },

  removeItem: async (itemId) => {
    await api.delete(`/cart/${itemId}`);
    await get().fetchCart();
  },

  clearCart: () => {
    set({ items: [], cartGroups: [], totalItems: 0, totalPrice: 0 });
  },
}));
