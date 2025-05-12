
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Menu, Bell, Search } from 'lucide-react';
import MedifinderLogo from './MedifinderLogo';
import DrawerMenu from './DrawerMenu';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderBarProps {
  title?: string;
  showBackButton?: boolean;
  showLogo?: boolean;
  showMenu?: boolean;
  showSearch?: boolean;
  showNotification?: boolean;
  showAvatar?: boolean;
  transparent?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const HeaderBar: React.FC<HeaderBarProps> = ({ 
  title, 
  showBackButton = false,
  showLogo = false,
  showMenu = false,
  showSearch = false,
  showNotification = false,
  showAvatar = false,
  transparent = false,
  className = "",
  children
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleBack = () => {
    if (location.pathname === '/') {
      // We're already at the home page
      return;
    }
    navigate(-1);
  };

  const handleNotifications = () => {
    navigate('/notifications');
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleSearch = () => {
    navigate('/search');
  };
  
  return (
    <header className={`flex items-center justify-between py-4 px-5 ${transparent ? 'bg-transparent' : 'bg-white shadow-sm'} z-50 ${className}`}>
      <div className="flex items-center gap-3">
        {showBackButton && (
          <button onClick={handleBack} className="p-1 text-medifinder-black hover:bg-gray-100 rounded-full">
            <ChevronLeft size={24} />
          </button>
        )}
        
        {showMenu && <DrawerMenu />}
        
        {showLogo && <MedifinderLogo />}
        
        {title && <h1 className="text-xl font-semibold text-medifinder-dark">{title}</h1>}
      </div>
      
      <div className="flex items-center gap-4">
        {showSearch && (
          <button onClick={handleSearch} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
            <Search size={20} />
          </button>
        )}
        
        {showNotification && (
          <button onClick={handleNotifications} className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full">
            <Bell size={20} />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-medifinder-tertiary">
              2
            </Badge>
          </button>
        )}
        
        {showAvatar && (
          <Avatar className="h-9 w-9 cursor-pointer" onClick={handleProfile}>
            <AvatarImage src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop" alt="User" />
            <AvatarFallback>MF</AvatarFallback>
          </Avatar>
        )}
        
        {children}
      </div>
    </header>
  );
};

export default HeaderBar;
