
import React, { useState, useEffect } from 'react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import { ShoppingCart, Plus, Minus, Trash2, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  type?: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  logo: string;
  description: string;
}

interface DeliveryOption {
  id: string;
  name: string;
  price: number;
  duration: string;
}

const CartPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [deliveryOption, setDeliveryOption] = useState<string>('standard');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  
  // Options de paiement disponibles
  const paymentMethods: PaymentMethod[] = [
    {
      id: 'wave',
      name: 'Wave',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Wave_money_transfer.svg',
      description: 'Paiement mobile via Wave'
    },
    {
      id: 'orange-money',
      name: 'Orange Money',
      logo: 'https://upload.wikimedia.org/wikipedia/fr/a/a3/Orange_Money.png',
      description: 'Paiement mobile via Orange Money'
    },
    {
      id: 'cash',
      name: 'Paiement à la livraison',
      logo: 'https://cdn-icons-png.flaticon.com/512/2331/2331941.png',
      description: 'Payez à la réception de votre commande'
    }
  ];

  // Options de livraison
  const deliveryOptions: DeliveryOption[] = [
    {
      id: 'express',
      name: 'Livraison express',
      price: 2000,
      duration: '1-2 heures'
    },
    {
      id: 'standard',
      name: 'Livraison standard',
      price: 1000,
      duration: 'Aujourd\'hui'
    },
    {
      id: 'scheduled',
      name: 'Livraison programmée',
      price: 1500,
      duration: 'Choisir une date'
    }
  ];
  
  // Load cart items from localStorage on component mount
  useEffect(() => {
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (e) {
        console.error("Failed to parse cart items from localStorage", e);
      }
    }
  }, []);
  
  // Update localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);
  
  const updateQuantity = (id: string, increment: boolean) => {
    setCartItems(prevItems => 
      prevItems.map(item => {
        if (item.id === id) {
          const newQuantity = increment ? item.quantity + 1 : Math.max(1, item.quantity - 1);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };
  
  const removeItem = (id: string, name: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    toast({
      title: "Produit retiré",
      description: `${name} a été retiré du panier`,
    });
  };
  
  const clearCart = () => {
    setCartItems([]);
    toast({
      title: "Panier vidé",
      description: "Tous les articles ont été retirés du panier",
    });
  };

  const handleCheckout = () => {
    if (paymentMethod) {
      setIsProcessing(true);
      
      // Simuler un temps de traitement
      setTimeout(() => {
        setIsProcessing(false);
        setCheckoutOpen(false);
        
        // Afficher un message de réussite
        toast({
          title: "Commande effectuée !",
          description: `Votre commande a été traitée avec succès via ${paymentMethods.find(pm => pm.id === paymentMethod)?.name}.`,
        });
        
        // Vider le panier après commande
        clearCart();
      }, 2000);
    } else {
      toast({
        title: "Veuillez sélectionner un mode de paiement",
        variant: "destructive",
      });
    }
  };
  
  const selectedDeliveryOption = deliveryOptions.find(option => option.id === deliveryOption);
  const deliveryPrice = selectedDeliveryOption?.price || 1000;
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  return (
    <div className="h-screen flex flex-col">
      <HeaderBar 
        showBackButton 
        title="Panier" 
        className="fixed top-0 left-0 right-0 z-30" 
      />
      
      <div className="flex-1 px-4 pt-16 pb-20 overflow-auto">
        {cartItems.length > 0 ? (
          <>
            <div className="space-y-4 mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow p-3 flex items-center">
                  {item.image && (
                    <div className="h-16 w-16 mr-3 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover rounded-md" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-medium">{item.name}</h3>
                    {item.type && <p className="text-xs text-gray-500">{item.type}</p>}
                    <p className="text-medifinder-primary font-semibold">{item.price} FCFA</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => updateQuantity(item.id, false)}
                      className="bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center"
                    >
                      <Minus size={16} />
                    </button>
                    
                    <span className="w-6 text-center">{item.quantity}</span>
                    
                    <button 
                      onClick={() => updateQuantity(item.id, true)}
                      className="bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center"
                    >
                      <Plus size={16} />
                    </button>
                    
                    <button 
                      onClick={() => removeItem(item.id, item.name)}
                      className="ml-2 text-gray-400 hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-lg shadow p-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Sous-total:</span>
                <span>{totalAmount} FCFA</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Livraison ({selectedDeliveryOption?.name}):</span>
                <span>{deliveryPrice} FCFA</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold">
                <span>Total:</span>
                <span>{totalAmount + deliveryPrice} FCFA</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-4 mb-4">
              <h3 className="font-medium mb-2 flex items-center">
                <Truck size={18} className="mr-2 text-medifinder-primary" />
                Option de livraison
              </h3>
              
              <RadioGroup 
                value={deliveryOption} 
                onValueChange={setDeliveryOption}
                className="space-y-2"
              >
                {deliveryOptions.map(option => (
                  <div key={option.id} className="flex items-center space-x-2 border p-2 rounded-md">
                    <RadioGroupItem value={option.id} id={`delivery-${option.id}`} />
                    <Label htmlFor={`delivery-${option.id}`} className="flex-1">
                      <div className="flex justify-between">
                        <span>{option.name}</span>
                        <span className="font-medium">{option.price} FCFA</span>
                      </div>
                      <span className="text-xs text-gray-500">{option.duration}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <div className="space-y-3">
              <Button 
                className="w-full bg-medifinder-primary hover:bg-medifinder-dark"
                onClick={() => setCheckoutOpen(true)}
              >
                Passer à la caisse
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full" 
                onClick={clearCart}
              >
                Vider le panier
              </Button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center">
            <ShoppingCart size={64} className="text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Votre panier est vide</h2>
            <p className="text-gray-500 text-center mb-8">
              Ajoutez des produits à votre panier pour les acheter
            </p>
          </div>
        )}
      </div>
      
      <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Méthode de paiement</DialogTitle>
            <DialogDescription>
              Choisissez votre méthode de paiement préférée
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              {paymentMethods.map(method => (
                <div key={method.id} className="flex items-center space-x-2 border p-3 rounded-md">
                  <RadioGroupItem value={method.id} id={method.id} />
                  <div className="h-12 w-12 flex-shrink-0">
                    <img 
                      src={method.logo} 
                      alt={method.name} 
                      className="h-full w-full object-contain" 
                    />
                  </div>
                  <Label htmlFor={method.id} className="flex-1">
                    <span className="font-medium">{method.name}</span>
                    <p className="text-xs text-gray-500">{method.description}</p>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <DialogFooter className="sm:justify-between">
            <div className="text-sm text-gray-500">
              Total: <span className="font-bold">{totalAmount + deliveryPrice} FCFA</span>
            </div>
            <Button 
              onClick={handleCheckout}
              className="bg-medifinder-primary hover:bg-medifinder-dark"
              disabled={isProcessing}
            >
              {isProcessing ? "Traitement en cours..." : "Confirmer la commande"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <NavBar />
    </div>
  );
};

export default CartPage;
