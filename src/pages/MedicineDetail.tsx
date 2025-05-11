
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { medicines } from "@/data/mockData";
import { Medicine } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowLeft, ShoppingCart, AlertCircle, Check, Info, MapPin, Star, Plus, Minus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MedicineDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [medicine, setMedicine] = useState<Medicine | null>(null);
  const [quantity, setQuantity] = useState(1);
  
  useEffect(() => {
    const foundMedicine = medicines.find(med => med.id === id);
    if (foundMedicine) {
      setMedicine(foundMedicine);
    } else {
      navigate("/medicines");
    }
  }, [id, navigate]);
  
  const handleAddToCart = () => {
    if (!medicine) return;
    
    toast({
      title: "Ajouté au panier",
      description: `${quantity} ${medicine.name} ${quantity > 1 ? 'ont été ajoutés' : 'a été ajouté'} à votre panier`,
      duration: 3000,
    });
  };
  
  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };
  
  if (!medicine) {
    return (
      <AppLayout>
        <div className="md:pl-56 pt-6 container mx-auto px-4">
          <div className="text-center py-20">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-medium mb-2">Médicament non trouvé</h2>
            <p className="text-gray-500 mb-6">Ce médicament n'existe pas dans notre catalogue</p>
            <Button onClick={() => navigate("/medicines")}>
              Retour aux médicaments
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }
  
  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          {/* Back button & navigation */}
          <div className="mb-6">
            <Button 
              variant="ghost" 
              className="pl-0 text-gray-500 hover:text-black hover:bg-transparent"
              onClick={() => navigate("/medicines")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux médicaments
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="aspect-square bg-gray-50 rounded-md flex items-center justify-center p-8">
                <img 
                  src={medicine.image || "/placeholder.svg"} 
                  alt={medicine.name} 
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            
            {/* Product Info */}
            <div>
              <div className="mb-6">
                <div className="flex justify-between items-start mb-1">
                  <h1 className="text-2xl font-bold">{medicine.name}</h1>
                  <Badge className={medicine.requiresPrescription ? "bg-medifinder-warning" : "bg-medifinder-primary"}>
                    {medicine.requiresPrescription ? "Ordonnance requise" : "Sans ordonnance"}
                  </Badge>
                </div>
                <p className="text-gray-500">{medicine.category}</p>
                
                {/* Rating placeholder */}
                <div className="flex items-center mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`h-4 w-4 ${star <= 4.5 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium">4.5/5</span>
                  <span className="ml-1 text-sm text-gray-500">(48 avis)</span>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-2xl font-bold mb-1">{medicine.price.toLocaleString()} FCFA</p>
              </div>
              
              {/* Availability status */}
              {medicine.availability && medicine.availability.some(a => a.inStock) ? (
                <div className="flex items-center mb-6 text-green-600">
                  <Check className="h-5 w-5 mr-2" />
                  <span>En stock dans {medicine.availability.filter(a => a.inStock).length} pharmacies</span>
                </div>
              ) : (
                <div className="flex items-center mb-6 text-red-500">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  <span>Actuellement indisponible</span>
                </div>
              )}
              
              {/* Quantity selector */}
              <div className="mb-6">
                <p className="text-sm font-medium mb-2">Quantité</p>
                <div className="flex items-center">
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {/* Action buttons */}
              <div className="flex flex-col space-y-3">
                <Button 
                  className="bg-medifinder-primary hover:bg-medifinder-accent"
                  onClick={handleBuyNow}
                >
                  Acheter maintenant
                </Button>
                <Button 
                  variant="outline"
                  className="border-medifinder-primary text-medifinder-primary hover:bg-medifinder-light"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Ajouter au panier
                </Button>
                <Button 
                  variant="outline"
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  Trouver en pharmacie
                </Button>
              </div>
            </div>
          </div>
          
          {/* Product details */}
          <div className="mt-10">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid grid-cols-4 w-full md:w-auto">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="usage">Posologie</TabsTrigger>
                <TabsTrigger value="sideEffects">Effets secondaires</TabsTrigger>
                <TabsTrigger value="pharmacies">Disponibilité</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-4">
                <Card>
                  <CardContent className="pt-6">
                    <p>{medicine.description}</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="usage" className="mt-4">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-lg font-medium mb-2">Dosage et administration</h3>
                    <p className="mb-4">{medicine.dosage}</p>
                    
                    <div className="bg-blue-50 p-4 rounded-md flex">
                      <Info className="h-5 w-5 text-blue-500 mr-2 shrink-0" />
                      <p className="text-sm text-blue-700">
                        Toujours suivre les instructions de votre médecin ou pharmacien. 
                        Ne pas dépasser la dose recommandée.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="sideEffects" className="mt-4">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-lg font-medium mb-4">Effets secondaires possibles</h3>
                    <ul className="space-y-2">
                      {medicine.sideEffects?.map((effect, index) => (
                        <li key={index} className="flex items-start">
                          <span className="h-5 w-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs mr-2 mt-0.5">•</span>
                          <span>{effect}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="bg-yellow-50 p-4 rounded-md mt-6 flex">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 shrink-0" />
                      <p className="text-sm text-yellow-800">
                        Si vous ressentez des effets secondaires graves, consultez immédiatement un professionnel de santé.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="pharmacies" className="mt-4">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-lg font-medium mb-4">Disponibilité en pharmacie</h3>
                    
                    {medicine.availability && medicine.availability.length > 0 ? (
                      <div className="space-y-3">
                        {medicines
                          .find(med => med.id === medicine.id)?.availability
                          ?.map((av, index) => {
                            const pharmacy = {
                              name: `Pharmacie ${index + 1}`,
                              address: "Adresse non disponible",
                              distance: (1 + index) * 0.5,
                            };
                            
                            return (
                              <div key={av.pharmacyId} className="p-3 border rounded-lg">
                                <div className="flex justify-between">
                                  <div>
                                    <h4 className="font-medium">{pharmacy.name}</h4>
                                    <p className="text-sm text-gray-500">{pharmacy.address}</p>
                                    <div className="flex items-center mt-1">
                                      <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-sm text-gray-500">{pharmacy.distance} km</span>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    {av.inStock ? (
                                      <>
                                        <div className="flex items-center text-green-600 mb-1">
                                          <Check className="h-4 w-4 mr-1" />
                                          <span className="text-sm font-medium">En stock</span>
                                        </div>
                                        {av.quantity && (
                                          <span className="text-xs text-gray-500">{av.quantity} unités</span>
                                        )}
                                      </>
                                    ) : (
                                      <div className="flex items-center text-red-500">
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        <span className="text-sm font-medium">Rupture de stock</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500">Information de disponibilité non disponible</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          
          {/* Similar products placeholder */}
          <div className="mt-10">
            <h2 className="text-xl font-bold mb-6">Produits similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {medicines
                .filter(med => med.id !== medicine.id && med.category === medicine.category)
                .slice(0, 4)
                .map(med => (
                  <Card key={med.id} className="cursor-pointer" onClick={() => navigate(`/medicine/${med.id}`)}>
                    <div className="h-32 bg-gray-50 flex items-center justify-center p-4">
                      <img 
                        src={med.image || "/placeholder.svg"}
                        alt={med.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-medium text-sm truncate">{med.name}</h3>
                      <p className="text-sm font-bold mt-1">{med.price.toLocaleString()} FCFA</p>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default MedicineDetail;
