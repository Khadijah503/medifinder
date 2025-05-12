
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingCart, Calendar, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
  showBadge?: boolean;
}

const NavBar = () => {
  const location = useLocation();
  const [cartItems] = useLocalStorage<any[]>('cartItems', []);
  const cartItemCount = cartItems?.length || 0;
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems: NavItem[] = [
    { path: '/home', label: 'Accueil', icon: Home },
    { path: '/search', label: 'Rechercher', icon: Search },
    { 
      path: '/cart', 
      label: 'Panier', 
      icon: ShoppingCart, 
      showBadge: cartItemCount > 0 
    },
    { path: '/medication-tracker', label: 'Traitements', icon: Calendar },
    { path: '/profile', label: 'Profil', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-md z-40 pb-safe">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`flex flex-col items-center py-3 px-4 transition-colors ${active ? 'text-medifinder-primary' : 'text-gray-500'}`}
            >
              <div className={`relative ${active ? 'animate-bounce-gentle' : ''}`}>
                <Icon size={22} />
                {item.showBadge && (
                  <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center bg-medifinder-tertiary text-[10px]">
                    {cartItemCount}
                  </Badge>
                )}
                {active && (
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-5 h-1 bg-medifinder-primary rounded-full"/>
                )}
              </div>
              <span className={`text-xs mt-1 ${active ? 'font-medium' : ''}`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default NavBar;
