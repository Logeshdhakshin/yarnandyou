'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

const Header: React.FC = () => {
  const { auth, logout } = useAuth();
  const { state } = useCart();

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Yarn & You
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900">
              Home
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-gray-900">
              Products
            </Link>
            <Link href="/cart" className="text-gray-700 hover:text-gray-900">
              Cart ({state.items.length})
            </Link>
            {auth.isAuthenticated ? (
              <button onClick={logout} className="text-gray-700 hover:text-gray-900">
                Logout
              </button>
            ) : (
              <Link href="/login" className="text-gray-700 hover:text-gray-900">
                Login
              </Link>
            )}
          </nav>
          <div className="md:hidden">
            {/* Mobile menu button - simplified for now */}
            <span className="text-gray-700">Menu</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;