import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, User, LogOut, Plus, Home } from 'lucide-react';
import toast from 'react-hot-toast';

const Navigation = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

 return (
  <nav className="bg-white shadow-lg border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16">
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-2 text-[#5C3317] hover:text-[#3E2210] transition-colors">
            <MapPin className="h-8 w-8" />
            <span className="text-xl font-bold">Zafari24</span>
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive('/') 
                ? 'bg-[#F78F08]/20 text-[#5C3317]' 
                : 'text-[#5C3317] hover:text-[#3E2210] hover:bg-[#F78F08]/10'
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/dashboard') 
                    ? 'bg-[#F78F08]/20 text-[#5C3317]' 
                    : 'text-[#5C3317] hover:text-[#3E2210] hover:bg-[#F78F08]/10'
                }`}
              >
                <User className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/create"
                className="flex items-center space-x-1 px-4 py-2 bg-[#F78F08] text-[#5C3317] rounded-md text-sm font-medium hover:bg-[#e47e00] transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Add Experience</span>
              </Link>
              <div className="flex items-center space-x-3">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="h-8 w-8 rounded-full object-cover border-2 border-gray-200"
                />
                <span className="text-sm font-medium text-[#5C3317]">{user?.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-3 py-2 text-[#5C3317] hover:text-red-600 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="px-4 py-2 text-[#5C3317] hover:text-[#3E2210] text-sm font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-[#5C3317] bg-[#F78F08] rounded-md text-sm font-medium hover:bg-[#e47e00] transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  </nav>
);
};

export default Navigation;