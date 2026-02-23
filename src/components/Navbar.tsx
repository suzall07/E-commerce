import { Link, useNavigate } from 'react-router-dom';
import { UseAuth } from '../hooks/UseAuth';
import Button from './ui/Button';
import CartButton from './CartButton';

interface NavbarProps {
  onMenuClick?: () => void;
}

function Navbar({ onMenuClick }: NavbarProps) {
  const navigate = useNavigate();
  const { IsAuthenticated, Logout } = UseAuth();
  
  const handleLogout = () => {
    Logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-border-gray sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Menu Toggle - Only shown when onMenuClick is passed (e.g. Products page) */}
            {onMenuClick && (
              <button 
                onClick={onMenuClick}
                className="p-2 -ml-2 text-gray-400 hover:text-gray-600 lg:hidden flex items-center justify-center"
                aria-label="Open Sidebar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            )}

            {/* Logo */}
            <Link to="/" className="flex items-center group">
              <span className="text-base sm:text-xl font-black text-gray-900 tracking-tighter uppercase">
                Simple <span className="text-brand-blue italic">E-Com</span>
              </span>
            </Link>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-2 sm:gap-8">
            <div className="hidden md:flex items-center gap-6">
              <Link 
                to="/" 
                className="text-gray-600 font-bold text-xs uppercase tracking-widest hover:text-brand-blue transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/products" 
                className="text-gray-600 font-bold text-xs uppercase tracking-widest hover:text-brand-blue transition-colors"
              >
                Shop
              </Link>
            </div>

            {IsAuthenticated ? (
              <div className="flex items-center gap-2 sm:gap-6">
                <CartButton />

                <Link 
                  to="/profile" 
                   className="text-gray-600 font-bold text-xs uppercase tracking-widest hover:text-brand-blue transition-colors hidden sm:block"
                >
                  Profile
                </Link>

                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="text-[10px] text-red-600 font-black uppercase tracking-widest hover:bg-red-50 border border-transparent hover:border-red-100"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-4">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="font-bold text-xs uppercase tracking-widest">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="rounded-xl px-4 sm:px-6 font-bold text-xs uppercase tracking-widest">
                    Join
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;