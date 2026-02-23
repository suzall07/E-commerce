import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UseCart } from '../hooks/UseCart';
import { productService } from '../services/ProductService';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import StarRating from '../components/ui/StarRating';
import type { Product } from '../types';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { AddToCart } = UseCart();
  
  const [Product, SetProduct] = useState<Product | null>(null);
  const [Loading, SetLoading] = useState(true);
  const [Adding, SetAdding] = useState(false);

  useEffect(() => {
    const FetchProduct = async () => {
      if (!id) return;
      try {
        SetLoading(true);
        const Data = await productService.getById(Number(id));
        SetProduct(Data);
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        SetLoading(false);
      }
    };
    FetchProduct();
  }, [id]);

  const HandleAddToCart = () => {
    if (!Product) return;
    SetAdding(true);
    AddToCart(Product);
    setTimeout(() => SetAdding(false), 500);
  };

  if (Loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton height={500} className="w-full rounded-3xl" />
          <div className="space-y-6">
            <Skeleton height={40} className="w-3/4" />
            <Skeleton height={20} className="w-1/4" />
            <Skeleton height={100} className="w-full" />
            <Skeleton height={50} className="w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!Product) return <div className="text-center py-20 font-bold text-gray-500">Product not found.</div>;

  return (
    <div className="min-h-screen bg-surface-gray py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-gray-500 hover:text-brand-blue font-semibold mb-8 transition-colors"
        >
          <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span>
          Back to Collection
        </button>

        <div className="bg-white rounded-[2rem] border border-border-gray overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image Section */}
            <div className="bg-white p-10 lg:p-20 flex items-center justify-center border-b md:border-b-0 md:border-r border-border-gray">
              <img 
                src={Product.image} 
                alt={Product.title} 
                className="max-w-full max-h-[500px] object-contain"
              />
            </div>

            {/* Content Section */}
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <div className="space-y-6">
                <div>
                  <span className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-600 uppercase tracking-widest border border-border-gray">
                    {Product.category}
                  </span>
                  <h1 className="text-4xl font-extrabold text-gray-900 mt-6 tracking-tight leading-tight">
                    {Product.title}
                  </h1>
                </div>

                <div className="flex items-center gap-4">
                  <StarRating rating={Product.rating.rate} count={Product.rating.count} />
                  <span className="w-1 h-1 bg-gray-300 rounded-full" />
                  <span className="text-green-600 font-bold text-sm">In Stock</span>
                </div>

                <div className="text-4xl font-black text-gray-900 tracking-tighter">
                    ${Product.price.toFixed(2)}
                </div>

                <div className="py-6 border-y border-border-gray">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {Product.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="flex-1 py-4"
                    onClick={HandleAddToCart}
                    loading={Adding}
                  >
                    Add to Shopping Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;