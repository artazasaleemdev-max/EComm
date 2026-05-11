import React from 'react';
import { ShoppingCart, User, LogOut, Package, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { toast } from 'sonner';

function Header({ children }) {
  const navigate = useNavigate();
  const cart = useStore((state) => state.cart);
  const loginUser = useStore((state) => state.loginUser);
  const logout = useStore((state) => state.logout);

  const cartCount = cart?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/products");
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/products" className="flex items-center gap-2 group">
            <div className="p-2 bg-purple-600 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-purple-600/20">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Nexus<span className="text-purple-500">Store</span>
            </span>
          </Link>

          {/* Navigation Actions */}
          <div className="flex items-center gap-4">
            <Link 
              to="/cart" 
              className="relative p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-purple-500/30 transition-all group"
            >
              <ShoppingCart className="w-5 h-5 text-neutral-400 group-hover:text-purple-500" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-neutral-950 shadow-lg">
                  {cartCount}
                </span>
              )}
            </Link>
            {loginUser ? (
              <div className="flex items-center gap-2 pl-4 border-l border-neutral-800">
                <div className="relative group/profile">
                  <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-center hover:border-purple-500/30 cursor-pointer">
                    <User className="w-5 h-5 text-neutral-400 group-hover/profile:text-purple-500" />
                  </div>
                  <div className="absolute left-0 top-full mt-2 w-48 bg-neutral-900 border border-neutral-800 rounded-2xl p-2 opacity-0 invisible group-hover/profile:opacity-100 group-hover/profile:visible transition-all shadow-2xl z-50">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm font-semibold">Logout</span>
                    </button>
                  </div>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-medium text-white truncate max-w-[100px]">{loginUser.email.split('@')[0]}</p>
                  <p className="text-xs font-medium text-white truncate max-w-[100px]">{loginUser.email}</p>
                </div>
              </div>
            ) : (
              <Link 
                to="/login"
                className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20 active:scale-95"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="grow">
        {children}
      </main>
    </div>
  );
}

export default Header;