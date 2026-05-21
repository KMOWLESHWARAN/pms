import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Tag, 
  Warehouse, 
  ClipboardList, 
  BarChart3, 
  Users, 
  Settings,
  Grid,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Package, label: 'Products', path: '/products' },
    { icon: Tag, label: 'Pricing', path: '/pricing' },
    { icon: Warehouse, label: 'Inventory', path: '/inventory' },
    { icon: ClipboardList, label: 'Orders', path: '/orders' },
    { icon: BarChart3, label: 'Reports', path: '/reports' },
    { icon: Users, label: 'Customers', path: '/customers' },
    { icon: Users, label: 'Users & Roles', path: '/roles' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div 
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } bg-[#3E43BB] dark:bg-[#1E1B4B] text-white flex flex-col h-screen fixed left-0 top-0 border-r border-white/10 shadow-2xl transition-all duration-300 z-50`}
    >
      {/* Brand Header & Toggle */}
      <div className={`flex flex-col items-center mb-6 relative ${isCollapsed ? 'py-6 px-2' : 'p-6'}`}>
        {!isCollapsed ? (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <div className="bg-blue-400 p-2 rounded-lg text-white shadow-lg shadow-blue-400/30">
                <Grid size={20} />
              </div>
              <div>
                <h1 className="font-bold text-base leading-tight tracking-tight">Merchant Pro</h1>
                <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest mt-0.5">Enterprise</p>
              </div>
            </div>
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center w-full gap-4">
            <div className="bg-blue-400 p-2 rounded-lg text-white shadow-lg shadow-blue-400/30">
              <Grid size={24} />
            </div>
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="mt-2 bg-white/10 hover:bg-white/20 transition-colors rounded-lg p-2 flex items-center justify-center animate-in fade-in"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Navigation Links - Now with overflow control */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              title={isCollapsed ? item.label : ''}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 font-semibold' 
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              } ${isCollapsed ? 'justify-center' : ''}`}
            >
              <item.icon size={20} className={isActive ? 'text-white' : 'text-white/40 group-hover:text-white transition-colors'} />
              {!isCollapsed && <span className="text-[14px] whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
