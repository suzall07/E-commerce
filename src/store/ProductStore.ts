import { create } from 'zustand';
import { productService } from '../services/ProductService';
import type { Product } from '../types';

interface ProductState {
  AllProducts: Product[];
  Categories: string[];
  Loading: boolean;
  Error: string | null;
  SelectedCategory: string;
  SearchQuery: string;
  SortOrder: 'asc' | 'desc' | null;
  
  SetSelectedCategory: (category: string) => void;
  SetSearchQuery: (query: string) => void;
  SetSortOrder: (order: 'asc' | 'desc' | null) => void;
  FetchProducts: () => Promise<void>;
  FetchCategories: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  AllProducts: [],
  Categories: ['all'],
  Loading: false,
  Error: null,
  SelectedCategory: 'all',
  SearchQuery: '',
  SortOrder: null,

  SetSelectedCategory: (category) => set({ SelectedCategory: category }),
  SetSearchQuery: (query) => set({ SearchQuery: query }),
  SetSortOrder: (order) => set({ SortOrder: order }),

  FetchProducts: async () => {
    if (get().AllProducts.length > 0) return; // Prevent double fetch
    set({ Loading: true, Error: null });
    try {
      const data = await productService.getAll();
      set({ AllProducts: data, Loading: false });
    } catch {
      set({ Error: 'Failed to load products', Loading: false });
    }
  },

  FetchCategories: async () => {
    if (get().Categories.length > 1) return;
    try {
      const data = await productService.getCategories();
      set({ Categories: ['all', ...data] });
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  }
}));
