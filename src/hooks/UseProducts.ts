import { useState, useEffect, useCallback, useMemo } from 'react';
import { useProductStore } from '../store/ProductStore';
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
  TotalPages: number;
  HasMore: boolean;
  SetSelectedCategory: (category: string) => void;
  SetSearchQuery: (query: string) => void;
  SetSortOrder: (order: 'asc' | 'desc' | null) => void;
  SetPage: (page: number) => void;
  Refetch: () => Promise<void>;
}

export const UseProducts = (ItemsPerPage: number = 10): UseProductsReturn => {
  const {
    AllProducts,
    Categories,
    Loading,
    Error,
    SelectedCategory,
    SearchQuery,
    SortOrder,
    SetSelectedCategory,
    SetSearchQuery,
    SetSortOrder,
    FetchProducts,
    FetchCategories
  } = useProductStore();

  const [Page, SetPage] = useState(1);

  useEffect(() => {
    FetchProducts();
    FetchCategories();
  }, [FetchProducts, FetchCategories]);

  // Reset page when filters change
  useEffect(() => {
    SetPage(1);
  }, [SelectedCategory, SearchQuery, SortOrder]);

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
      // Create a new array for sorting to stay pure
      Filtered = [...Filtered].sort((a, b) => 
        SortOrder === 'asc' ? a.price - b.price : b.price - a.price
      );
    }

    return Filtered;
  }, [AllProducts, SelectedCategory, SearchQuery, SortOrder]);

  const TotalPages = Math.ceil(ProcessedProducts.length / ItemsPerPage);
  const PaginatedProducts = ProcessedProducts.slice((Page - 1) * ItemsPerPage, Page * ItemsPerPage);

  const SetPageNumber = useCallback((page: number) => {
    if (page >= 1 && page <= TotalPages) {
      SetPage(page);
    }
  }, [TotalPages]);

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
    TotalPages,
    HasMore: Page < TotalPages,
    SetSelectedCategory,
    SetSearchQuery,
    SetSortOrder,
    SetPage: SetPageNumber,
    Refetch
  };
};