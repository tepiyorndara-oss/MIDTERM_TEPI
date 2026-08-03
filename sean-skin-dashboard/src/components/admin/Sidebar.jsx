import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { Home, Box, Layers, ShoppingCart, Image, MessageSquare, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useContext(AppContext);

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: Home },
    { name: 'Products', path: '/admin/products', icon: Box },
    { name: 'Categories', path: '/admin/categories', icon: Layers },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Content', path: '/admin/content', icon: MessageSquare },
    { name: 'Gallery', path: '/admin/gallery', icon: Image },
    { name: 'Customer Messages', path: '/admin/messages', icon: MessageSquare },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    
    <div className="w-16 md:w-64 shrink-0 bg-[#F3EEE6] text-[#2D312E] min-h-screen p-3 md:p-5 flex flex-col justify-between border-r border-[#E5DFD5] transition-all duration-300">
      <div>
      
        <div className="mb-8 pb-4 border-b border-[#E5DFD5] text-center md:text-left">
          <h1 className="text-sm md:text-xl font-Sans font-bold tracking-widest text-[#2D312E]">
            <span className="hidden md:inline">SEAN SKIN</span>
            <span className="md:hidden">SEAN SKIN</span>
          </h1>
          <span className="hidden md:block text-xs font-sans tracking-normal font-normal text-[#7F8C7D] mt-1">
            ADMIN PANEL
          </span>
        </div>

        {/* Menu Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const IconComponent = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                title={item.name} 
                className={`flex items-center justify-center md:justify-start gap-3 px-2 md:px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#2D312E] text-[#FBF9F5] shadow-sm'
                    : 'text-[#4A4E4B] hover:bg-[#E8E2D7] hover:text-[#2D312E]'
                }`}
              >
                <IconComponent className="w-5 h-5 shrink-0" />
                
                <span className="hidden md:inline truncate">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Button Logout */}
      <button
        onClick={handleLogout}
        title="Logout"
        className="flex items-center justify-center gap-2 w-full bg-[#E5DFD5] hover:bg-[#2D312E] text-[#2D312E] hover:text-[#FBF9F5] py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 mt-6"
      >
        <LogOut className="w-4 h-4 shrink-0" />
        <span className="hidden md:inline">Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;