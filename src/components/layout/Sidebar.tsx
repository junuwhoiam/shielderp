import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingCart, Receipt, Users, Package, BarChart2, Settings, X, Shield, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NavItem } from '@/types';

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: Home, path: '/' },
  { label: 'Sales', icon: Receipt, path: '/sales' },
  { label: 'Purchases', icon: ShoppingCart, path: '/purchases' },
  { label: 'Parties', icon: Users, path: '/parties' },
  { label: 'Items', icon: Package, path: '/items' },
  { label: 'Payments', icon: Wallet, path: '/payments' },
  { label: 'Reports', icon: BarChart2, path: '/reports' },
];

type SidebarProps = {
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
};

const Sidebar = ({ isSidebarOpen, setSidebarOpen }: SidebarProps) => {
  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={cn(
          'fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden',
          isSidebarOpen ? 'block' : 'hidden'
        )}
        onClick={() => setSidebarOpen(false)}
      ></div>

      <aside className={cn(
        "bg-white text-gray-800 flex flex-col transition-transform duration-300 ease-in-out z-40",
        "fixed inset-y-0 left-0 w-64 md:static md:translate-x-0",
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <Shield className="text-blue-600" size={28} />
            <span className="text-xl font-bold">ShieldERP</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden p-1">
            <X size={24} />
          </button>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors',
                  isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                )
              }
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
                cn(
                  'flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors',
                  isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                )
              }
          >
            <Settings className="mr-3 h-5 w-5" />
            Settings
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
