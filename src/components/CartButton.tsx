import { Link } from 'react-router-dom';
import { UseCart } from '../hooks/UseCart';

function CartButton() {
  const { TotalItems } = UseCart();
  
  return (
    <Link 
      to="/cart" 
      className="relative flex items-center justify-center w-10 h-10 border border-border-gray rounded-xl hover:border-brand-blue hover:bg-gray-50 group transition-all"
    >
      {/* Shopping Cart Icon */}
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-5 w-5 text-gray-600 group-hover:text-brand-blue transition-colors" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
        />
      </svg>
      
      {/* Badge showing number of items */}
      {TotalItems > 0 && (
        <span className="absolute -top-1.5 -right-1.5 bg-brand-blue text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center shadow-sm">
          {TotalItems}
        </span>
      )}
    </Link>
  );
}

export default CartButton;