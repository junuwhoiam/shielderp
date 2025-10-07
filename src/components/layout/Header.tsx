import React from 'react';
import { Search, Bell, UserCircle, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { useNavigate } from 'react-router-dom';

type HeaderProps = {
  children?: React.ReactNode;
}

const Header = ({ children }: HeaderProps) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center">
        {children}
        <div className="relative ml-4 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search transactions, parties..."
            className="w-64 pl-10 pr-4 py-2 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full hover:bg-gray-100">
          <Bell size={20} className="text-gray-600" />
        </button>
        <div className="flex items-center space-x-2 p-1 rounded-lg">
          <UserCircle size={28} className="text-gray-600" />
          <div className="hidden lg:block">
            <p className="text-sm font-medium">{user?.email}</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
        <button onClick={handleLogout} className="p-2 rounded-full hover:bg-gray-100" title="Log Out">
          <LogOut size={20} className="text-red-500" />
        </button>
      </div>
    </header>
  );
};

export default Header;
