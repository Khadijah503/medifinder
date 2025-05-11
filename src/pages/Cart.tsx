
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MinusCircle, PlusCircle, Trash2, CreditCard, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

// Mock cart items - in a real app this would come from a cart state/context
const initialCartItems = [
  {
    id: "med1",
    name: "Paracétamol",
    price: 1500,
    quantity: 2,
    image: "/placeholder.svg",
  },
  {
    id: "med3",
    name: "Ibuprofène",
    price: 2000,
    quantity: 1,
    image: "/placeholder.svg",
  }
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [paymentMethod, setPaymentMethod] = useState("wave");
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const { toast } = useToast();

  const updateQuantity = (id: string, change: number) => {
    setCartItems(prev => 
      prev.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + change) } 
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Article supprimé",
      description: "L'article a été retiré de votre panier",
    });
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 1000;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    setPaymentDialogOpen(true);
  };

  const processPayment = () => {
    toast({
      title: "Paiement en cours",
      description: `Redirection vers ${paymentMethod === "wave" ? "Wave" : "Orange Money"}...`,
    });
    
    // Simulate payment process
    setTimeout(() => {
      toast({
        title: "Commande confirmée",
        description: "Votre paiement a été accepté et votre commande est en cours de préparation.",
        variant: "success",
      });
      setPaymentDialogOpen(false);
      setCartItems([]);
    }, 2000);
  };

  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Votre Panier</h1>

          {cartItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                {cartItems.map(item => (
                  <Card key={item.id} className="mb-4">
                    <CardContent className="p-4">
                      <div className="flex items-center">
                        <div className="w-16 h-16 bg-gray-100 flex items-center justify-center rounded-md mr-4">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-gray-500">Prix unitaire: {item.price.toLocaleString()} FCFA</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => updateQuantity(item.id, -1)}
                            disabled={item.quantity <= 1}
                          >
                            <MinusCircle className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <PlusCircle className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => removeItem(item.id)}
                            className="text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div>
                <Card>
                  <CardContent className="p-4">
                    <h2 className="font-bold text-lg mb-4">Récapitulatif</h2>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between">
                        <span>Sous-total</span>
                        <span>{subtotal.toLocaleString()} FCFA</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Frais de livraison</span>
                        <span>{deliveryFee.toLocaleString()} FCFA</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between font-bold">
                        <span>Total</span>
                        <span>{total.toLocaleString()} FCFA</span>
                      </div>
                    </div>
                    
                    <RadioGroup 
                      value={paymentMethod} 
                      onValueChange={setPaymentMethod}
                      className="mb-4"
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <RadioGroupItem value="wave" id="wave" />
                        <Label htmlFor="wave" className="flex items-center">
                          <div className="w-8 h-8 rounded bg-blue-500 text-white flex items-center justify-center mr-2">W</div>
                          Wave
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="orange" id="orange" />
                        <Label htmlFor="orange" className="flex items-center">
                          <div className="w-8 h-8 rounded bg-orange-500 text-white flex items-center justify-center mr-2">O</div>
                          Orange Money
                        </Label>
                      </div>
                    </RadioGroup>
                    
                    <Button 
                      className="w-full bg-medifinder-primary hover:bg-medifinder-accent"
                      onClick={handleCheckout}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Procéder au paiement
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="h-8 w-8 text-gray-500" />
              </div>
              <h2 className="text-xl font-medium mb-2">Votre panier est vide</h2>
              <p className="text-gray-500 mb-6">Ajoutez des médicaments à votre panier pour passer commande</p>
              <Button 
                className="bg-medifinder-primary hover:bg-medifinder-accent"
                onClick={() => window.location.href = "/medicines"}
              >
                Parcourir les médicaments
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmation de paiement</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="mb-4">Vous allez être redirigé vers le service de paiement {paymentMethod === "wave" ? "Wave" : "Orange Money"} pour finaliser votre commande d'un montant de <strong>{total.toLocaleString()} FCFA</strong>.</p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-4">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                <p className="text-sm text-yellow-800">
                  Assurez-vous que votre compte {paymentMethod === "wave" ? "Wave" : "Orange Money"} dispose de fonds suffisants.
                </p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPaymentDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={processPayment} className="bg-medifinder-primary hover:bg-medifinder-accent">
              Confirmer le paiement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default Cart;
