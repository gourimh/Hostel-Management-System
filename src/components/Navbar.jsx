import React, { useState } from 'react';
import { LogOut, Bell, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = ({ userName = 'User', userEmail = 'user@example.com' }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 transition-all">
      <div className="px-4 sm:px-6 py-3 flex justify-between items-center h-16 shrink-0">
        {/* Left Section */}
        <div className="flex-1 flex items-center pl-10 md:pl-0">
          <h2 className="text-lg font-semibold text-slate-800 tracking-tight hidden sm:block">
            Welcome back, <span className="text-primary">{userName}</span>
          </h2>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
          {/* Notifications */}
          <button className="relative p-2 hover:bg-slate-100 rounded-full transition-colors group focus:outline-none">
            <Bell size={20} className="text-slate-500 group-hover:text-slate-800 transition-colors" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full" />
          </button>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 p-1 pr-2 hover:bg-slate-50 rounded-full transition-colors focus:outline-none border border-transparent hover:border-slate-200"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white font-semibold text-sm shadow-sm ring-2 ring-white">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden md:flex flex-col items-start pr-1">
                <p className="font-semibold text-sm text-slate-700 leading-none mb-1 text-left">{userName}</p>
                <p className="text-xs text-slate-500 leading-none">{userEmail}</p>
              </div>
              <ChevronDown size={16} className={`text-slate-400 hidden md:block transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowDropdown(false)} 
                />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50 animate-slideUp origin-top-right">
                  <div className="px-4 py-3 border-b border-slate-100 md:hidden">
                    <p className="font-semibold text-sm text-slate-800">{userName}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{userEmail}</p>
                  </div>
                  <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 transition-colors text-left text-slate-700">
                    <User size={16} className="text-slate-400" />
                    <span className="text-sm font-medium">My Profile</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-rose-50 transition-colors text-left text-rose-600 border-t border-slate-100 mt-1 pt-2 group"
                  >
                    <LogOut size={16} className="text-rose-500 group-hover:text-rose-600" />
                    <span className="text-sm font-medium">Sign Out</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
