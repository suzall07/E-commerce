import { create } from 'zustand';
import type { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const loadCartFromStorage = (): CartItem[] => {
  try {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
    return [];
  }
};

const saveCartToStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem('cart', JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
};

export const useCartStore = create<CartState>((set, get) => ({
  items: loadCartFromStorage(),

  addItem: (product: Product) => {
    const items = get().items;
    const existingItem = items.find(item => item.product.id === product.id);

    let updatedItems: CartItem[];

    if (existingItem) {
      updatedItems = items.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      // Add new item with quantity 1
      updatedItems = [...items, { product, quantity: 1 }];
    }

    saveCartToStorage(updatedItems);
    set({ items: updatedItems });
  },

  removeItem: (productId: number) => {
    const updatedItems = get().items.filter(
      item => item.product.id !== productId
    );
    saveCartToStorage(updatedItems);
    set({ items: updatedItems });
  },

  updateQuantity: (productId: number, quantity: number) => {
    if (quantity <= 0) {
      // Remove item if quantity is 0 or negative
      get().removeItem(productId);
      return;
    }

    const updatedItems = get().items.map(item =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    );
    
    saveCartToStorage(updatedItems);
    set({ items: updatedItems });
  },

  clearCart: () => {
    localStorage.removeItem('cart');
    set({ items: [] });
  },

  getTotalPrice: () => {
    const total = get().items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
    return Number(total.toFixed(2));
  },

  getTotalItems: () => {
    const total = get().items.reduce(
      (total, item) => total + item.quantity,
      0
    );
    return total;
  },
}));