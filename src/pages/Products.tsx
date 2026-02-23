import { useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { UseProducts } from '../hooks/UseProducts';
import { UseCart } from '../hooks/UseCart';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Pagination from '../components/ui/Pagination';
import type { Product } from '../types';

function Products() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { AddToCart } = UseCart();
  const {
    Products,
    Loading,
    SearchQuery,
    Page,
    TotalPages,
    SetSelectedCategory,
    SetSearchQuery,
    SetPage
  } = UseProducts();

  // Sync category from URL if present
  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      SetSelectedCategory(category);
    }
  }, [searchParams, SetSelectedCategory]);

  const HandleAddToCart = useCallback((e: React.MouseEvent, Product: Product) => {
    e.stopPropagation();
    AddToCart(Product);
  }, [AddToCart]);

  const HandleProductClick = useCallback((ProductId: number) => {
    navigate(`/products/${ProductId}`);
  }, [navigate]);

  const HandlePageChange = (newPage: number) => {
    SetPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Search and Filters Header */}
      <header className="bg-white border-b border-border-gray py-6 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight uppercase">Collection</h1>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Input
                placeholder="Search products..."
                value={SearchQuery}
                onChange={(e) => SetSearchQuery(e.target.value)}
                className="flex-1 sm:w-64"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {Products.map((product) => (
            <div key={product.id}>
              <Card 
                product={product} 
                onClick={() => HandleProductClick(product.id)}
                onAddToCart={HandleAddToCart}
              />
            </div>
          ))}

          {/* Loading Skeletons */}
          {Loading && Array.from({ length: 6 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="bg-white rounded-2xl p-4 shadow-sm border border-border-gray space-y-4">
              <Skeleton height={200} className="w-full" />
              <Skeleton height={20} className="w-2/3" />
              <Skeleton height={20} className="w-1/2" />
            </div>
          ))}
        </div>

        {/* Pagination */}
        {!Loading && Products.length > 0 && (
          <Pagination 
            currentPage={Page}
            totalPages={TotalPages}
            onPageChange={HandlePageChange}
          />
        )}

        {/* Empty State */}
        {!Loading && Products.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-border-gray border-dashed">
            <h3 className="text-xl font-bold text-gray-800">No results found</h3>
            <p className="text-gray-500 mt-2 text-sm italic">Try refined keywords or reset filters in the sidebar.</p>
            <Button 
                variant="secondary" 
                className="mt-6 font-bold"
                onClick={() => { SetSearchQuery(''); SetSelectedCategory('all'); }}
            >
                Reset Store
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Products;