import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { UseProducts } from '../hooks/UseProducts';
import { UseCart } from '../hooks/UseCart';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

function Products() {
  const navigate = useNavigate();
  const { AddToCart } = UseCart();
  const {
    Products,
    Categories,
    Loading,
    Error,
    SelectedCategory,
    SearchQuery,
    SortOrder,
    HasMore,
    SetSelectedCategory,
    SetSearchQuery,
    SetSortOrder,
    LoadMore
  } = UseProducts(12);

  const [ShowFilters, SetShowFilters] = useState(false);
  const ObserverRef = useRef<IntersectionObserver | null>(null);
  const LoadMoreRef = useRef<HTMLDivElement>(null);

  // Infinite scroll
  useEffect(() => {
    if (Loading) return;

    ObserverRef.current = new IntersectionObserver(
      (Entries) => {
        if (Entries[0].isIntersecting && HasMore) {
          LoadMore();
        }
      },
      { threshold: 0.5 }
    );

    if (LoadMoreRef.current) {
      ObserverRef.current.observe(LoadMoreRef.current);
    }

    return () => {
      if (ObserverRef.current) {
        ObserverRef.current.disconnect();
      }
    };
  }, [Loading, HasMore, LoadMore]);

  const HandleAddToCart = useCallback((e: React.MouseEvent, Product: import('../types').Product) => {
    e.stopPropagation();
    AddToCart(Product);
  }, [AddToCart]);

  const HandleProductClick = useCallback((ProductId: number) => {
    navigate(`/products/${ProductId}`);
  }, [navigate]);

  if (Error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{Error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
            <Button
              variant="secondary"
              onClick={() => SetShowFilters(!ShowFilters)}
              className="lg:hidden"
            >
              {ShowFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`
            lg:w-64 flex-shrink-0
            ${ShowFilters ? 'block' : 'hidden lg:block'}
          `}>
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-20">
              <h2 className="font-semibold text-gray-900 mb-4">Filters</h2>
              
              {/* Search */}
              <div className="mb-6">
                <label htmlFor="search-input" className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <Input
                  id="search-input"
                  type="text"
                  placeholder="Search products..."
                  value={SearchQuery}
                  onChange={(e) => SetSearchQuery(e.target.value)}
                />
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label htmlFor="category-select" className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  id="category-select"
                  value={SelectedCategory}
                  onChange={(e) => SetSelectedCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Select product category"
                >
                  {Categories.map((Category) => (
                    <option key={Category} value={Category}>
                      {Category.charAt(0).toUpperCase() + Category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="mb-6">
                <label htmlFor="sort-select" className="block text-sm font-medium text-gray-700 mb-2">
                  Sort by Price
                </label>
                <select
                  id="sort-select"
                  value={SortOrder || ''}
                  onChange={(e) => SetSortOrder(e.target.value as 'asc' | 'desc' || null)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Sort products by price"
                >
                  <option value="">None</option>
                  <option value="asc">Low to High</option>
                  <option value="desc">High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {Loading && Products.length === 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} variant="card" />
                ))}
              </div>
            ) : (
              <>
                {Products.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No products found</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Products.map((Product) => (
                      <div key={Product.id} className="relative group">
                        <Card
                          product={Product}
                          onClick={() => HandleProductClick(Product.id)}
                        />
                        <Button
                          size="sm"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => HandleAddToCart(e, Product)}
                          aria-label={`Add ${Product.title} to cart`}
                        >
                          Add to Cart
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Load more trigger */}
                <div ref={LoadMoreRef} className="h-10 mt-8">
                  {Loading && Products.length > 0 && (
                    <div className="flex justify-center">
                      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" role="status">
                        <span className="sr-only">Loading more products...</span>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;