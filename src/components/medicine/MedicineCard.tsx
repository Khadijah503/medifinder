
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useToast } from "@/hooks/use-toast";

interface Medicine {
  id: number;
  name: string;
  description: string;
  dosage: string;
  price: string;
  image: string;
  requiresPrescription: boolean;
  category?: string;
  distance?: string;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  dosage?: string;
}

interface MedicineCardProps {
  medicine: Medicine;
}

const MedicineCard: React.FC<MedicineCardProps> = ({ medicine }) => {
  const [favorites, setFavorites] = useLocalStorage<number[]>('favorite-medicines', []);
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>('cartItems', []);
  const { toast } = useToast();
  const isFavorite = favorites.includes(medicine.id);
  
  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorite) {
      setFavorites(favorites.filter(id => id !== medicine.id));
      toast({
        title: "Retiré des favoris",
        description: `${medicine.name} a été retiré de vos favoris`,
      });
    } else {
      setFavorites([...favorites, medicine.id]);
      toast({
        title: "Ajouté aux favoris",
        description: `${medicine.name} a été ajouté à vos favoris`,
      });
    }
  };
  
  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Convert price from string format to number
    const priceStr = medicine.price.replace('€', '').replace(',', '.');
    const eurPrice = parseFloat(priceStr);
    const fcfaPrice = Math.round(eurPrice * 655.957);
    
    const existingItem = cartItems.find(item => item.id === medicine.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: medicine.id,
        name: medicine.name,
        price: fcfaPrice,
        quantity: 1,
        image: medicine.image,
        dosage: medicine.dosage
      }]);
    }
    
    toast({
      title: "Ajouté au panier",
      description: `${medicine.name} a été ajouté au panier`,
    });
  };
  
  // Convertir le prix en FCFA
  const priceInFCFA = () => {
    // Convertir le format "12,99 €" en nombre puis convertir en FCFA (1 EUR ≈ 655.957 FCFA)
    const eurPrice = parseFloat(medicine.price.replace('€', '').replace(',', '.'));
    const fcfaPrice = Math.round(eurPrice * 655.957);
    return fcfaPrice.toLocaleString('fr-FR') + ' FCFA';
  };
  
  return (
    <Link to={`/product/${medicine.id}`}>
      <Card className="overflow-hidden hover:shadow transition-all hover:-translate-y-1 h-full">
        <div className="aspect-video relative bg-gray-50">
          {medicine.image ? (
            <img 
              src={medicine.image} 
              alt={medicine.name} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
              Pas d'image
            </div>
          )}
          
          <button 
            onClick={handleToggleFavorite}
            className={`absolute top-2 right-2 p-1.5 rounded-full ${
              isFavorite ? 'bg-red-100 text-red-500' : 'bg-white/80 text-gray-400'
            }`}
          >
            <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
          
          {medicine.category && (
            <Badge className="absolute top-2 left-2 bg-medifinder-primary/90 text-white">
              {medicine.category}
            </Badge>
          )}
          
          <button
            onClick={addToCart}
            className="absolute bottom-2 right-2 bg-medifinder-primary text-white rounded-full p-1.5 shadow-md"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
        
        <CardContent className="p-3">
          <div className="flex justify-between items-start">
            <h3 className="font-medium text-medifinder-dark">{medicine.name}</h3>
            {medicine.requiresPrescription && (
              <Badge variant="outline" className="text-xs h-5">Rx</Badge>
            )}
          </div>
          
          <p className="text-xs text-gray-500 line-clamp-1 mt-1">{medicine.description}</p>
          <p className="text-xs text-gray-500 mt-1">{medicine.dosage}</p>
          
          <div className="flex justify-between items-center mt-2">
            <p className="text-medifinder-primary font-semibold">{priceInFCFA()}</p>
            <Badge variant="secondary" className="bg-medifinder-light text-medifinder-primary hover:bg-medifinder-light hover:text-medifinder-primary text-xs">
              Voir détails
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default MedicineCard;
