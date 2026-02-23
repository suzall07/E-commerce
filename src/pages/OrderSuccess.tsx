import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UseCart } from '../hooks/UseCart';
import Button from '../components/ui/Button';

function OrderSuccess() {
  const navigate = useNavigate();
  const { ClearCart } = UseCart();

  useEffect(() => {
    // Simulate order completion by clearing the cart on mount
    ClearCart();
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [ClearCart]);

  return (
    <div className="min-h-screen bg-surface-gray flex items-center justify-center px-4 py-20">
      <div className="max-w-xl w-full text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white p-12 lg:p-16 rounded-[3.5rem] border border-border-gray shadow-xl relative overflow-hidden">
          {/* Success Decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50" />
          
          <div className="w-24 h-24 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-10 ring-8 ring-green-50/50">
            <svg 
              className="w-12 h-12 text-green-600 animate-in zoom-in duration-500 delay-300 fill-none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2.5}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M5 13l4 4L19 7" 
                className="animate-draw-path"
              />
            </svg>
          </div>

          <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-tight">
            Order Successful!
          </h1>
          
          <p className="text-gray-500 mt-6 text-lg leading-relaxed max-w-sm mx-auto">
            Your purchase has been confirmed. We've received your order and are starting to prepare it.
          </p>

          <div className="mt-12 space-y-4">
            <Button 
              variant="primary" 
              size="lg" 
              className="w-full py-5 text-lg rounded-2xl shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/40 transition-all font-bold"
              onClick={() => navigate('/products')}
            >
              Continue Shopping
            </Button>
          </div>
          
          <div className="mt-10 pt-8 border-t border-gray-100 italic text-gray-400 text-sm">
            Confirmation email has been sent to your inbox.
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
