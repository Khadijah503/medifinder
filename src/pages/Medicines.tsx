
import React, { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { medicines } from "@/data/mockData";
import { Medicine } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, ShoppingCart, AlertCircle, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const Medicines = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>(medicines);
  const { toast } = useToast();
  
  useEffect(() => {
    setFilteredMedicines(
      medicines.filter(med => 
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm]);

  const handleAddToCart = (medicine: Medicine) => {
    toast({
      title: "Ajouté au panier",
      description: `${medicine.name} a été ajouté à votre panier`,
      duration: 3000,
    });
  };

  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Médicaments</h1>
          
          {/* Search and filter */}
          <div className="flex flex-col md:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher un médicament..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2 whitespace-nowrap">
              <Filter className="h-4 w-4" />
              Filtrer
            </Button>
          </div>

          {/* Medicines list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedicines.map((medicine) => (
              <Card key={medicine.id} className="overflow-hidden">
                <div className="h-40 bg-gray-100 flex items-center justify-center">
                  <img 
                    src={medicine.image} 
                    alt={medicine.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{medicine.name}</h3>
                    <Badge className={medicine.requiresPrescription ? "bg-medifinder-warning" : "bg-medifinder-primary"}>
                      {medicine.requiresPrescription ? "Ordonnance" : "Sans ordonnance"}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-3">{medicine.category}</p>
                  <p className="text-sm mb-4 line-clamp-2">{medicine.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-lg">{medicine.price.toLocaleString()} FCFA</p>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          // Navigate to medicine detail
                          console.log("View details:", medicine.name);
                        }}
                      >
                        Détails
                      </Button>
                      <Button 
                        size="sm"
                        className="bg-medifinder-primary hover:bg-medifinder-accent"
                        onClick={() => handleAddToCart(medicine)}
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Availability indicator */}
                  <div className="mt-3 flex items-center text-sm">
                    {medicine.availability && medicine.availability.some(a => a.inStock) ? (
                      <>
                        <Check className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-green-600">Disponible dans {medicine.availability.filter(a => a.inStock).length} pharmacie(s)</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-red-500 mr-1" />
                        <span className="text-red-600">Actuellement indisponible</span>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredMedicines.length === 0 && (
            <div className="text-center p-10">
              <p className="text-gray-500">Aucun médicament trouvé pour cette recherche.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Medicines;
