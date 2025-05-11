
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Plus, Minus, ChevronRight, Truck, MapPin } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

// Simulation du panier
const cartItems = [
  {
    id: "med1",
    name: "Paracétamol",
    price: 1500,
    image: "/placeholder.svg",
    quantity: 2,
    pharmacy: "Pharmacie Centrale"
  },
  {
    id: "med2",
    name: "Ibuprofène",
    price: 2200,
    image: "/placeholder.svg",
    quantity: 1,
    pharmacy: "Pharmacie de la Gare"
  }
];

const Cart = () => {
  const [items, setItems] = useState(cartItems);
  const [paymentMethod, setPaymentMethod] = useState("wave");
  const [deliveryMethod, setDeliveryMethod] = useState("delivery");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const { toast } = useToast();

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    
    toast({
      title: "Article retiré",
      description: "L'article a été retiré de votre panier",
      variant: "destructive"
    });
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = deliveryMethod === "delivery" ? 1000 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (paymentMethod === "wave" || paymentMethod === "orange") {
      if (!phoneNumber) {
        toast({
          title: "Numéro de téléphone requis",
          description: "Veuillez entrer votre numéro de téléphone pour le paiement mobile",
          variant: "destructive"
        });
        return;
      }
    }

    if (deliveryMethod === "delivery" && !address) {
      toast({
        title: "Adresse requise",
        description: "Veuillez entrer votre adresse de livraison",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Commande confirmée",
      description: `Votre commande de ${total} FCFA a été confirmée.`,
    });
  };

  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Mon Panier</h1>

          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Produits */}
              <div className="md:col-span-2 space-y-4">
                {items.map(item => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex">
                        <div className="h-20 w-20 bg-gray-100 rounded-md flex items-center justify-center mr-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="max-h-16 max-w-16 object-contain"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <h3 className="font-bold">{item.name}</h3>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-400"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-sm text-gray-500">Vendu par: {item.pharmacy}</p>
                          <div className="flex justify-between items-center mt-2">
                            <div className="flex items-center border rounded-md">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <span className="font-bold">{item.price} FCFA</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Résumé et paiement */}
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <h3 className="font-bold text-lg">Résumé de la commande</h3>
                    <div className="flex justify-between">
                      <span>Sous-total</span>
                      <span>{subtotal} FCFA</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Frais de livraison</span>
                      <span>{deliveryFee} FCFA</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>{total} FCFA</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 space-y-4">
                    <h3 className="font-bold text-lg">Mode de livraison</h3>
                    <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="delivery" id="delivery" />
                        <Label htmlFor="delivery" className="flex items-center">
                          <Truck className="h-4 w-4 mr-2" />
                          Livraison à domicile (+1000 FCFA)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        <RadioGroupItem value="pickup" id="pickup" />
                        <Label htmlFor="pickup" className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          Récupérer en pharmacie
                        </Label>
                      </div>
                    </RadioGroup>

                    {deliveryMethod === "delivery" && (
                      <div className="pt-2">
                        <Label htmlFor="address">Adresse de livraison</Label>
                        <Input
                          id="address"
                          placeholder="Entrez votre adresse complète"
                          className="mt-1"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 space-y-4">
                    <h3 className="font-bold text-lg">Mode de paiement</h3>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="wave" id="wave" />
                        <Label htmlFor="wave" className="flex items-center">
                          <div className="h-6 w-6 mr-2 rounded bg-blue-500 flex items-center justify-center text-white font-bold text-xs">W</div>
                          Wave
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        <RadioGroupItem value="orange" id="orange" />
                        <Label htmlFor="orange" className="flex items-center">
                          <div className="h-6 w-6 mr-2 rounded bg-orange-500 flex items-center justify-center text-white font-bold text-xs">OM</div>
                          Orange Money
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        <RadioGroupItem value="cash" id="cash" />
                        <Label htmlFor="cash">Paiement à la livraison</Label>
                      </div>
                    </RadioGroup>

                    {(paymentMethod === "wave" || paymentMethod === "orange") && (
                      <div className="pt-2">
                        <Label htmlFor="phone">Numéro de téléphone</Label>
                        <Input
                          id="phone"
                          placeholder="Exemple: 77 123 45 67"
                          className="mt-1"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Button 
                  className="w-full bg-medifinder-primary hover:bg-medifinder-accent"
                  onClick={handleCheckout}
                >
                  Confirmer la commande
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-gray-100 rounded-full h-24 w-24 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="h-10 w-10 text-gray-400" />
              </div>
              <h2 className="text-lg font-bold mb-2">Votre panier est vide</h2>
              <p className="text-gray-500 mb-6">Explorez notre catalogue de médicaments pour ajouter des articles à votre panier.</p>
              <Button 
                onClick={() => window.location.href = '/medicines'}
                className="bg-medifinder-primary hover:bg-medifinder-accent"
              >
                Explorer les médicaments
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Cart;
