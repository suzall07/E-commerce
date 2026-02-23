import { useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { UseProducts } from '../hooks/UseProducts';
import { UseCart } from '../hooks/UseCart';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import type { Product } from '../types';

function Products() {
  const navigate = useNavigate();
  const { AddToCart } = UseCart();
  const {
    Products,
    Categories,
    Loading,
    HasMore,
    SelectedCategory,
    SearchQuery,
    SortOrder,
    SetSelectedCategory,
    SetSearchQuery,
    SetSortOrder,
    LoadMore
  } = UseProducts();

  const Observer = useRef<IntersectionObserver | undefined>(undefined);
  const LastProductRef = useCallback((node: HTMLDivElement) => {
    if (Loading) return;
    if (Observer.current) Observer.current.disconnect();

    Observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && HasMore) {
        LoadMore();
      }
    });

    if (node) Observer.current.observe(node);
  }, [Loading, HasMore, LoadMore]);

  const HandleAddToCart = useCallback((e: React.MouseEvent, Product: Product) => {
    e.stopPropagation();
    AddToCart(Product);
  }, [AddToCart]);

  const HandleProductClick = useCallback((ProductId: number) => {
    navigate(`/products/${ProductId}`);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-surface-gray">
      {/* Search and Filters Header */}
      <header className="bg-white border-b border-border-gray py-8 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Our Collection</h1>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <Input
                placeholder="Search products..."
                value={SearchQuery}
                onChange={(e) => SetSearchQuery(e.target.value)}
                className="w-full sm:w-64"
              />
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select 
                  className="bg-white border border-border-gray text-gray-700 text-sm rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-blue/20 outline-none w-full sm:w-auto"
                  value={SelectedCategory || 'all'}
                  onChange={(e) => SetSelectedCategory(e.target.value)}
                >
                  {Categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <select 
                  className="bg-white border border-border-gray text-gray-700 text-sm rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-blue/20 outline-none w-full sm:w-auto"
                  value={SortOrder || ''}
                  onChange={(e) => SetSortOrder(e.target.value as 'asc' | 'desc' | null)}
                >
                  <option value="">Sort by Price</option>
                  <option value="asc">Price: Low to High</option>
                  <option value="desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {Products.map((product, index) => (
            <div 
              key={product.id}
              ref={index === Products.length - 1 ? LastProductRef : undefined}
            >
              <Card 
                product={product} 
                onClick={() => HandleProductClick(product.id)}
                onAddToCart={HandleAddToCart}
              />
            </div>
          ))}

          {/* Loading Skeletons */}
          {Loading && Array.from({ length: 8 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="bg-white rounded-2xl p-4 shadow-sm border border-border-gray space-y-4">
              <Skeleton height={200} className="w-full" />
              <Skeleton height={20} className="w-2/3" />
              <Skeleton height={20} className="w-1/2" />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!Loading && Products.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-border-gray border-dashed">
            <h3 className="text-xl font-bold text-gray-800">No products found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search terms.</p>
            <Button 
                variant="secondary" 
                className="mt-6"
                onClick={() => { SetSearchQuery(''); SetSelectedCategory('all'); }}
            >
                Clear all filters
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Products;