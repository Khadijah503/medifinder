
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ChevronLeft, ChevronRight, ShoppingCart, MapPin } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import ChatBubble from '@/components/ChatBubble';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  type?: string;
}

// Les données des produits (simulées)
const products = [
  {
    id: '1',
    name: 'Paracétamol',
    description: 'Antidouleur et antipyrétique qui soulage la douleur et réduit la fièvre.',
    dosage: '500 mg - Boite de 16 comprimés',
    price: 1500,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
    type: 'Anti-douleur',
    requiresPrescription: false,
    pharmacies: [
      { id: '1', name: 'Pharmacie Centrale', distance: '350m', stock: true },
      { id: '2', name: 'Pharmacie de la Gare', distance: '1.2km', stock: true },
    ]
  },
  {
    id: '2',
    name: 'Amoxicilline',
    description: 'Antibiotique de la famille des pénicillines utilisé pour traiter diverses infections bactériennes.',
    dosage: '1000 mg - Boite de 14 comprimés',
    price: 2500,
    rating: 4.0,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=800&auto=format&fit=crop',
    type: 'Antibiotique',
    requiresPrescription: true,
    pharmacies: [
      { id: '3', name: 'Grande Pharmacie', distance: '2.1km', stock: true },
    ]
  },
  {
    id: '3',
    name: 'Vitamine C',
    description: 'Complément alimentaire pour renforcer le système immunitaire et lutter contre la fatigue.',
    dosage: '1000 mg - Boite de 20 comprimés',
    price: 1200,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=800&auto=format&fit=crop',
    type: 'Complément',
    requiresPrescription: false,
    pharmacies: [
      { id: '1', name: 'Pharmacie Centrale', distance: '350m', stock: true },
      { id: '2', name: 'Pharmacie de la Gare', distance: '1.2km', stock: true },
      { id: '3', name: 'Grande Pharmacie', distance: '2.1km', stock: true },
    ]
  }
];

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>('cartItems', []);
  const { toast } = useToast();
  
  // Trouver le produit en fonction de l'ID
  const product = products.find(p => p.id === id) || products[0];
  
  const handleAddToCart = () => {
    const newItem: CartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.image,
      type: product.type
    };
    
    const existingItemIndex = cartItems.findIndex(item => item.id === product.id);
    
    if (existingItemIndex !== -1) {
      // Mettre à jour la quantité si l'article existe déjà
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setCartItems(updatedItems);
    } else {
      // Ajouter un nouvel article
      setCartItems([...cartItems, newItem]);
    }
    
    toast({
      title: "Produit ajouté au panier",
      description: `${quantity} ${product.name} ${quantity > 1 ? 'ont été ajoutés' : 'a été ajouté'} au panier.`,
    });
  };
  
  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleFindInPharmacy = () => {
    setIsMapOpen(true);
  };
  
  return (
    <div className="pb-20">
      <HeaderBar showBackButton title="Détails du Médicament" />
      
      <div className="relative bg-white">
        <div className="p-6 flex justify-center">
          <img src={product.image} alt={product.name} className="h-48 object-contain rounded-lg shadow-sm" />
          <button 
            className={`absolute top-4 right-4 p-2 rounded-full ${isFavorite ? 'text-red-500' : 'text-gray-400'}`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      
      <div className="px-4 py-2 bg-white">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <button 
              className="w-full mr-2 bg-medifinder-primary text-white rounded-md py-3 font-medium"
              onClick={handleFindInPharmacy}
            >
              Trouver en pharmacie
            </button>
            <button 
              className="w-full ml-2 border border-medifinder-primary text-medifinder-primary rounded-md py-3 font-medium"
              onClick={handleAddToCart}
            >
              Ajouter au panier
            </button>
          </div>

          <div>
            <h1 className="text-xl font-semibold">{product.name}</h1>
            <p className="text-gray-500 text-sm">{product.type} • {product.dosage}</p>
            {!product.requiresPrescription ? (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full mt-1 inline-block">
                Sans ordonnance
              </span>
            ) : (
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full mt-1 inline-block">
                Nécessite une ordonnance
              </span>
            )}
          </div>
          
          <div className="text-xl font-bold text-medifinder-primary">
            {product.price} FCFA
          </div>
        </div>
        
        <div className="flex items-center mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="ml-1 text-sm text-gray-500">{product.rating.toFixed(1)}</span>
        </div>
        
        <div className="mt-6">
          <h2 className="text-lg font-semibold">Description</h2>
          <p className="text-gray-600 mt-2 text-sm">
            {showFullDescription ? product.description : `${product.description.substring(0, 100)}...`}
          </p>
          <button 
            className="text-medifinder-primary text-sm mt-1"
            onClick={() => setShowFullDescription(!showFullDescription)}
          >
            {showFullDescription ? 'Voir moins' : 'Voir plus'}
          </button>
        </div>
        
        <div className="mt-5">
          <h2 className="text-lg font-semibold">Disponibilité en pharmacie</h2>
          <div className="mt-2 space-y-2">
            {product.pharmacies.map(pharmacy => (
              <div key={pharmacy.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <div className="bg-medifinder-light p-2 rounded-full mr-3">
                    <MapPin size={16} className="text-medifinder-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{pharmacy.name}</p>
                    <p className="text-xs text-gray-500">Distance: {pharmacy.distance}</p>
                  </div>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  En stock
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-6 flex items-center">
          <span className="text-gray-700 mr-4">Quantité</span>
          <div className="flex items-center">
            <button 
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <ChevronLeft size={16} />
            </button>
            <span className="mx-4 w-8 text-center">{quantity}</span>
            <button 
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
              onClick={() => setQuantity(quantity + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button
            variant="outline" 
            className="flex items-center justify-center"
            onClick={handleAddToCart}
          >
            <ShoppingCart size={16} className="mr-2" />
            Ajouter au panier
          </Button>
          <Button
            className="bg-medifinder-primary hover:bg-medifinder-dark"
            onClick={handleBuyNow}
          >
            Acheter maintenant
          </Button>
        </div>
      </div>
      
      <Dialog open={isMapOpen} onOpenChange={setIsMapOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Pharmacies à proximité</DialogTitle>
          </DialogHeader>
          
          <div className="py-4">
            <div className="bg-gray-100 rounded-lg h-40 mb-4 flex items-center justify-center">
              <MapPin size={32} className="text-medifinder-primary" />
              <p className="text-sm text-gray-500">Carte des pharmacies</p>
            </div>
            
            <div className="space-y-2">
              {product.pharmacies.map(pharmacy => (
                <div key={pharmacy.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <div className="bg-medifinder-light p-2 rounded-full mr-3">
                      <MapPin size={16} className="text-medifinder-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{pharmacy.name}</p>
                      <p className="text-xs text-gray-500">Distance: {pharmacy.distance}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    En stock
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              className="w-full bg-medifinder-primary hover:bg-medifinder-dark"
              onClick={() => navigate('/pharmacies')}
            >
              Voir toutes les pharmacies
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <NavBar />
      <ChatBubble />
    </div>
  );
};

export default ProductDetailPage;
