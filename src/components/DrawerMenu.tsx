
import React, { useState, useEffect } from 'react';
import { Menu, Home, Search, Camera, Calendar, MessageCircle, Heart, FileText, User, ShoppingCart, Info, HelpCircle, Settings, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

// Sample products for quick adding to cart - Mise à jour avec des produits de parapharmacie
const quickAddProducts = [
  {
    id: '1',
    name: 'Crème hydratante',
    price: 1500,
    type: 'Soin visage',
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1556227702-d1e4e7b5c232?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Complément vitamine',
    price: 1200,
    type: 'Complément',
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Pansements',
    price: 900,
    type: 'Premiers secours',
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Gel hydroalcoolique',
    price: 450,
    type: 'Hygiène',
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1584483720412-ce931f4aefa8?q=80&w=200&auto=format&fit=crop'
  }
];

const DrawerMenu = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [cartItemCount, setCartItemCount] = useState(0);
  const isMobile = useIsMobile();

  // Load cart count from localStorage on component mount
  useEffect(() => {
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      try {
        const items = JSON.parse(storedCart);
        setCartItemCount(items.length);
      } catch (e) {
        console.error("Failed to parse cart items from localStorage", e);
      }
    }
  }, []);

  const menuItems = [
    { name: "Accueil", icon: <Home size={20} />, path: "/home" },
    { name: "Rechercher", icon: <Search size={20} />, path: "/search" },
    { name: "Scanner", icon: <Camera size={20} />, path: "/scan" },
    { name: "Mes Traitements", icon: <Calendar size={20} />, path: "/medication-tracker" },
    { name: "Conseils Santé", icon: <MessageCircle size={20} />, path: "/health-tips" },
    { name: "Favoris", icon: <Heart size={20} />, path: "/favorites" },
    { name: "Ordonnances", icon: <FileText size={20} />, path: "/prescriptions" },
    { 
      name: "Panier", 
      icon: <ShoppingCart size={20} />, 
      path: "/cart",
      badge: cartItemCount > 0 ? cartItemCount : undefined
    },
    { name: "Paramètres", icon: <Settings size={20} />, path: "/settings" },
  ];

  const infoItems = [
    { name: "À propos", icon: <Info size={20} />, path: "/about" },
    { name: "FAQ", icon: <HelpCircle size={20} />, path: "/faq" },
  ];

  const handleLogout = () => {
    navigate('/login');
  };

  const addToCart = (product: typeof quickAddProducts[0]) => {
    const storedCart = localStorage.getItem('cartItems');
    let cartItems = [];
    
    if (storedCart) {
      try {
        cartItems = JSON.parse(storedCart);
      } catch (e) {
        console.error("Failed to parse cart items from localStorage", e);
      }
    }

    // Check if the item is already in the cart
    const existingItem = cartItems.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      // Increment quantity if already in cart
      cartItems = cartItems.map((item: any) => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      // Add new item with quantity 1
      cartItems.push({ 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        quantity: 1,
        image: product.image,
        type: product.type
      });
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    setCartItemCount(cartItems.length);
    
    toast({
      title: "Produit ajouté",
      description: `${product.name} a été ajouté au panier`,
    });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="p-2 rounded-full focus:outline-none">
          <Menu size={24} />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] p-0">
        <ScrollArea className="h-[calc(100vh-2rem)]">
          <div className="py-4">
            {/* User Profile Section */}
            <SheetClose asChild>
              <Link to="/profile" className="flex items-center p-4 border-b border-gray-100">
                <Avatar className="h-16 w-16 mr-4">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gray-200">
                    <User size={32} className="text-gray-500" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-lg font-semibold">Michel Durant</h2>
                  <p className="text-gray-500 text-sm">michel.durant@example.com</p>
                </div>
              </Link>
            </SheetClose>

            {/* Main menu items */}
            <h2 className="text-lg font-semibold mt-4 mb-2 px-4">Menu</h2>
            <div className="space-y-4">
              <div className="px-4 py-2">
                <ul className="space-y-2">
                  {menuItems.map((item) => (
                    <li key={item.name}>
                      <SheetClose asChild>
                        <Link 
                          to={item.path} 
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100"
                        >
                          <span className="text-medifinder-primary">{item.icon}</span>
                          <span>{item.name}</span>
                          {item.badge && (
                            <Badge className="ml-auto bg-medifinder-primary text-white">{item.badge}</Badge>
                          )}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Info menu items */}
            <h2 className="text-lg font-semibold mt-4 mb-2 px-4">Information</h2>
            <div className="space-y-4">
              <div className="px-4 py-2">
                <ul className="space-y-2">
                  {infoItems.map((item) => (
                    <li key={item.name}>
                      <SheetClose asChild>
                        <Link 
                          to={item.path} 
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100"
                        >
                          <span className="text-medifinder-primary">{item.icon}</span>
                          <span>{item.name}</span>
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Parapharmacie - Achats rapides section */}
            <h2 className="text-lg font-semibold mt-4 mb-2 px-4">Parapharmacie</h2>
            <div className="space-y-4">
              <div className="px-4 py-2">
                <ul className="space-y-2">
                  {quickAddProducts.map((product) => (
                    <li key={product.id}>
                      <button
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-between w-full gap-3 p-2 rounded-lg hover:bg-gray-100"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-medifinder-primary">
                            <ShoppingCart size={20} />
                          </span>
                          <span>{product.name}</span>
                        </div>
                        <span className="text-xs text-gray-500">{product.price} FCFA</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Logout button */}
            <div className="px-4 py-2 mt-4 mb-4">
              <SheetClose asChild>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 p-2 rounded-lg text-red-500 hover:bg-gray-100"
                >
                  <LogOut size={20} />
                  <span>Se déconnecter</span>
                </button>
              </SheetClose>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

export default DrawerMenu;
