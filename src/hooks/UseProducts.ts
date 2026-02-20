import { useState, useEffect, useCallback, useMemo } from 'react';
import { productService } from '../services/ProductService';
import type { Product } from '../types';

interface UseProductsReturn {
  Products: Product[];
  FilteredProducts: Product[];
  Categories: string[];
  Loading: boolean;
  Error: string | null;
  SelectedCategory: string;
  SearchQuery: string;
  SortOrder: 'asc' | 'desc' | null;
  Page: number;
  HasMore: boolean;
  SetSelectedCategory: (category: string) => void;
  SetSearchQuery: (query: string) => void;
  SetSortOrder: (order: 'asc' | 'desc' | null) => void;
  LoadMore: () => void;
  Refetch: () => Promise<void>;
}

export const UseProducts = (ItemsPerPage: number = 10): UseProductsReturn => {
  const [AllProducts, SetAllProducts] = useState<Product[]>([]);
  const [Categories, SetCategories] = useState<string[]>([]);
  const [Loading, SetLoading] = useState(true);
  const [Error, SetError] = useState<string | null>(null);
  const [SelectedCategory, SetSelectedCategory] = useState<string>('all');
  const [SearchQuery, SetSearchQuery] = useState('');
  const [SortOrder, SetSortOrder] = useState<'asc' | 'desc' | null>(null);
  const [Page, SetPage] = useState(1);

  // Memoize fetch functions to prevent recreation on every render
  const FetchProducts = useCallback(async () => {
    try {
      SetLoading(true);
      SetError(null);
      const Data = await productService.getAll();
      SetAllProducts(Data);
    } catch {
      SetError('Failed to load products. Please try again.');
    } finally {
      SetLoading(false);
    }
  }, []); // No dependencies - this function is stable

  const FetchCategories = useCallback(async () => {
    try {
      const Data = await productService.getCategories();
      SetCategories(['all', ...Data]);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  }, []); // No dependencies - this function is stable

  useEffect(() => {
    FetchProducts();
    FetchCategories();
  }, [FetchProducts, FetchCategories]); // Now these dependencies are stable

  const ProcessedProducts = useMemo(() => {
    let Filtered = [...AllProducts];

    if (SelectedCategory !== 'all') {
      Filtered = Filtered.filter(p => p.category === SelectedCategory);
    }

    if (SearchQuery) {
      const Query = SearchQuery.toLowerCase();
      Filtered = Filtered.filter(p => 
        p.title.toLowerCase().includes(Query) || 
        p.description.toLowerCase().includes(Query)
      );
    }

    if (SortOrder) {
      Filtered.sort((a, b) => 
        SortOrder === 'asc' ? a.price - b.price : b.price - a.price
      );
    }

    return Filtered;
  }, [AllProducts, SelectedCategory, SearchQuery, SortOrder]);

  const HasMore = Page * ItemsPerPage < ProcessedProducts.length;
  const PaginatedProducts = ProcessedProducts.slice(0, Page * ItemsPerPage);

  const LoadMore = useCallback(() => {
    if (HasMore) {
      SetPage(prev => prev + 1);
    }
  }, [HasMore]);

  const Refetch = useCallback(async () => {
    SetPage(1);
    await FetchProducts();
  }, [FetchProducts]);

  return {
    Products: PaginatedProducts,
    FilteredProducts: ProcessedProducts,
    Categories,
    Loading,
    Error,
    SelectedCategory,
    SearchQuery,
    SortOrder,
    Page,
    HasMore,
    SetSelectedCategory,
    SetSearchQuery,
    SetSortOrder,
    LoadMore,
    Refetch
  };
};