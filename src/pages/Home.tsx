import { useNavigate, Link } from 'react-router-dom';
import { UseProducts } from '../hooks/UseProducts';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import { UseCart } from '../hooks/UseCart';
import type { Product } from '../types';
import { useCallback } from 'react';

function Home() {
  const navigate = useNavigate();
  const { Products, Loading } = UseProducts(3); // Just get first 3 for Home
  const { AddToCart } = UseCart();

  const HandleAddToCart = useCallback((e: React.MouseEvent, Product: Product) => {
    e.stopPropagation();
    AddToCart(Product);
  }, [AddToCart]);

  const HandleProductClick = useCallback((ProductId: number) => {
    navigate(`/products/${ProductId}`);
  }, [navigate]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-surface-gray border-b border-border-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter mb-6 uppercase">
            Simple <span className="text-brand-blue italic">Store</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 font-bold uppercase tracking-widest text-[10px]">
            Premium Quality. Minimalist Design. Essential Gear.
          </p>
          <Button 
            size="lg" 
            className="px-10 py-4 font-black rounded-xl uppercase tracking-widest text-xs"
            onClick={() => navigate('/products')}
          >
            Explore All
          </Button>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-2 h-8 bg-brand-blue rounded-full" />
            <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">
              Featured Items
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-border-gray space-y-4">
                  <Skeleton height={200} className="w-full" />
                  <Skeleton height={20} className="w-2/3" />
                  <Skeleton height={20} className="w-1/2" />
                </div>
              ))
            ) : (
              Products.map((product) => (
                <div key={product.id}>
                  <Card 
                    product={product} 
                    onClick={() => HandleProductClick(product.id)}
                    onAddToCart={HandleAddToCart}
                  />
                </div>
              ))
            )}
          </div>

          <div className="mt-16 text-center">
             <Link 
                to="/products"
                className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-brand-blue transition-colors underline decoration-brand-blue/30 underline-offset-8"
             >
                View full collection →
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
