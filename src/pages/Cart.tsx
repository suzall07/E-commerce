import { Link, useNavigate } from 'react-router-dom';
import { UseCart } from '../hooks/UseCart';
import Button from '../components/ui/Button';

function Cart() {
  const navigate = useNavigate();
  const { Items, TotalPrice, RemoveFromCart, ChangeQuantity, ClearCart } = UseCart();

  if (Items.length === 0) {
    return (
      <div className="min-h-screen bg-surface-gray py-20 px-4">
        <div className="max-w-2xl mx-auto text-center bg-white p-12 lg:p-20 rounded-[3rem] border border-border-gray shadow-sm">
          <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Your cart is empty</h2>
          <p className="text-gray-500 mt-4 text-lg max-w-sm mx-auto">
            Looks like you haven't added any items to your shopping cart yet.
          </p>
          <Button 
            variant="primary" 
            size="lg" 
            className="mt-10 px-12"
            onClick={() => navigate('/products')}
          >
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-gray py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Shopping Cart</h1>
                <p className="text-gray-500 font-medium">You have {Items.length} items in your cart</p>
            </div>
            <button 
                onClick={ClearCart}
                className="text-sm font-bold text-red-600 hover:text-red-700 uppercase tracking-widest"
            >
                Clear Cart
            </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {Items.map((item) => (
              <div 
                key={item.product.id} 
                className="bg-white p-6 rounded-2xl border border-border-gray shadow-sm group hover:border-brand-blue/30 transition-all flex flex-col sm:flex-row items-center gap-6"
              >
                <div className="w-24 h-24 bg-white p-2 rounded-xl border border-gray-100 flex-shrink-0">
                  <img 
                    src={item.product.image} 
                    alt={item.product.title} 
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <Link 
                    to={`/products/${item.product.id}`}
                    className="text-lg font-bold text-gray-900 hover:text-brand-blue truncate block"
                  >
                    {item.product.title}
                  </Link>
                  <p className="text-sm text-gray-500 mt-1 capitalize">{item.product.category}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-border-gray rounded-xl overflow-hidden bg-gray-50">
                    <button 
                      onClick={() => ChangeQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                      className="px-4 py-2 hover:bg-gray-100 text-gray-600 transition-colors"
                    >
                      −
                    </button>
                    <span className="px-4 font-bold text-gray-900">{item.quantity}</span>
                    <button 
                      onClick={() => ChangeQuantity(item.product.id, item.quantity + 1)}
                      className="px-4 py-2 hover:bg-gray-100 text-gray-600 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[100px]">
                    <p className="text-xl font-black text-gray-900">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <button 
                    onClick={() => RemoveFromCart(item.product.id)}
                    className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-[2rem] border border-border-gray shadow-sm sticky top-28 space-y-6">
              <h2 className="text-xl font-bold text-gray-900 tracking-tight pb-4 border-b border-border-gray">Order Summary</h2>
              
              <div className="space-y-4">
                  <div className="flex justify-between text-gray-600 font-medium">
                    <span>Subtotal</span>
                    <span>${TotalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 font-medium">
                    <span>Shipping</span>
                    <span className="text-green-600 font-bold uppercase text-xs tracking-widest">Free</span>
                  </div>
                  <div className="pt-4 border-t border-border-gray flex justify-between items-end">
                    <span className="text-gray-900 font-extrabold uppercase text-sm tracking-widest">Total</span>
                    <span className="text-3xl font-black text-brand-blue tracking-tighter">
                      ${TotalPrice.toFixed(2)}
                    </span>
                  </div>
              </div>

              <div className="pt-6">
                <Button 
                    variant="primary" 
                    size="lg" 
                    className="w-full py-4 text-lg"
                    onClick={() => navigate('/checkout')}
                >
                    Proceed to Checkout
                </Button>
                <Link 
                    to="/products"
                    className="block text-center text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors mt-6 uppercase tracking-widest"
                >
                    ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;