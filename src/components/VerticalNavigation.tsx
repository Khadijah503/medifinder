
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  ShoppingCart, 
  Calendar, 
  User, 
  Leaf, 
  MessageCircle,
  FileText,
  Heart,
  Settings,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export function VerticalNavigation() {
  const location = useLocation();
  const [cartItems] = useLocalStorage<any[]>('cartItems', []);
  const cartItemCount = cartItems?.length || 0;
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { 
      label: 'Accueil', 
      icon: Home, 
      path: '/home' 
    },
    { 
      label: 'Rechercher', 
      icon: Search, 
      path: '/search' 
    },
    { 
      label: 'Remèdes naturels', 
      icon: Leaf, 
      path: '/traditional-medicine' 
    },
    { 
      label: 'Traitements', 
      icon: Calendar, 
      path: '/medication-tracker' 
    },
    { 
      label: 'Conseils santé', 
      icon: MessageCircle, 
      path: '/health-tips' 
    },
    { 
      label: 'Ordonnances', 
      icon: FileText, 
      path: '/prescriptions' 
    },
    { 
      label: 'Favoris', 
      icon: Heart, 
      path: '/favorites' 
    },
    { 
      label: 'Panier', 
      icon: ShoppingCart, 
      path: '/cart',
      badge: cartItemCount > 0 ? cartItemCount : undefined
    },
    { 
      label: 'Profil', 
      icon: User, 
      path: '/profile' 
    },
    { 
      label: 'Paramètres', 
      icon: Settings, 
      path: '/settings' 
    }
  ];
  
  const isActive = (path: string) => location.pathname === path;

  // Mobile navigation with Sheet
  const MobileNav = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu />
          <span className="sr-only">Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <div className="flex flex-col h-full">
          <div className="p-4 border-b flex items-center gap-4">
            <Avatar>
              <AvatarImage src="" />
              <AvatarFallback className="bg-medifinder-primary text-white">
                MF
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">MediFinder</p>
              <p className="text-xs text-muted-foreground">Votre santé, notre priorité</p>
            </div>
          </div>
          <nav className="flex-1 overflow-auto">
            <ul className="p-2 space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                      isActive(item.path) 
                        ? "bg-medifinder-primary text-white" 
                        : "hover:bg-medifinder-light text-gray-700"
                    )}
                  >
                    <item.icon size={20} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <Badge className="bg-medifinder-tertiary text-white">
                        {item.badge}
                      </Badge>
                    )}
                    {isActive(item.path) && <ChevronRight size={16} />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );

  // Desktop navigation sidebar
  return (
    <>
      <MobileNav />
      <aside className="fixed top-0 left-0 hidden md:flex flex-col w-64 h-full bg-white border-r border-gray-100 shadow-sm">
        <div className="p-4 border-b flex items-center gap-4">
          <Avatar>
            <AvatarImage src="" />
            <AvatarFallback className="bg-medifinder-primary text-white">
              MF
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">MediFinder</p>
            <p className="text-xs text-muted-foreground">Votre santé, notre priorité</p>
          </div>
        </div>
        <nav className="flex-1 overflow-auto pt-4">
          <ul className="px-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                    isActive(item.path) 
                      ? "bg-medifinder-primary text-white" 
                      : "hover:bg-medifinder-light text-gray-700"
                  )}
                >
                  <item.icon size={20} />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge className="bg-medifinder-tertiary text-white">
                      {item.badge}
                    </Badge>
                  )}
                  {isActive(item.path) && <ChevronRight size={16} />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t text-sm text-center text-muted-foreground">
          © 2025 MediFinder
        </div>
      </aside>
    </>
  );
}
