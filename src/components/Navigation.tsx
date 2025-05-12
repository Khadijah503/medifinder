
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MapPin, MessageCircle, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navigation() {
  const location = useLocation();
  const [isSearchActive, setIsSearchActive] = useState(false);
  
  const navItems = [
    { icon: Home, label: 'Accueil', path: '/' },
    { icon: MapPin, label: 'Carte', path: '/map' },
    { icon: Search, label: 'Recherche', path: '/search', isSearch: true },
    { icon: MessageCircle, label: 'Chat', path: '/chat' },
    { icon: User, label: 'Profil', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
      <div className="max-w-lg mx-auto px-2">
        <ul className="flex justify-between">
          {navItems.map((item) => (
            <li key={item.path} className="relative">
              <Link
                to={item.path}
                className={cn(
                  "flex flex-col items-center pt-2 pb-1 px-3",
                  location.pathname === item.path ? "text-medifinder-primary" : "text-gray-500"
                )}
                onClick={() => {
                  if (item.isSearch) setIsSearchActive(!isSearchActive);
                }}
              >
                <item.icon className={cn(
                  "h-6 w-6 mb-1",
                  location.pathname === item.path ? "text-medifinder-primary" : "text-gray-500"
                )} />
                <span className="text-xs">{item.label}</span>
                {location.pathname === item.path && (
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-medifinder-primary rounded-t-full" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
