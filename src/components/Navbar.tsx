import { Link, useNavigate } from 'react-router-dom';
import { UseAuth } from '../hooks/UseAuth';
import Button from './ui/Button';
import CartButton from './CartButton';

function Navbar() {
  const navigate = useNavigate();
  const { IsAuthenticated, Logout } = UseAuth();
  
  const handleLogout = () => {
    Logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-border-gray sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              E-Commerce
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <Link 
              to="/products" 
              className="text-gray-600 font-semibold text-sm hover:text-brand-blue transition-colors"
            >
              Products
            </Link>

            {IsAuthenticated ? (
              <div className="flex items-center gap-6">
                <CartButton />

                <Link 
                  to="/profile" 
                   className="text-gray-600 font-semibold text-sm hover:text-brand-blue transition-colors"
                >
                  Profile
                </Link>

                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="text-xs text-red-600 font-bold hover:bg-red-50"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="font-bold">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="rounded-xl px-6">
                    Sign Up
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