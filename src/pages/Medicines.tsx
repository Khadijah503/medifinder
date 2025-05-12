
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { medicines } from "@/data/mockData";
import { Medicine } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, ShoppingCart, AlertCircle, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categories = [...new Set(medicines.map(med => med.category))];

// Images adaptées pour chaque catégorie de médicament
const categoryImages = {
  "Antalgique": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=300&h=200",
  "Antibiotique": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&q=80&w=300&h=200",
  "Anti-inflammatoire": "https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=300&h=200", 
  "Bronchodilatateur": "https://images.unsplash.com/photo-1631549916768-4119b4123a21?auto=format&fit=crop&q=80&w=300&h=200",
  "Anti-acide": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=300&h=200",
};

const Medicines = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>(medicines);
  const { toast } = useToast();
  
  useEffect(() => {
    setFilteredMedicines(
      medicines.filter(med => {
        const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             med.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             med.description.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesCategory = selectedCategory === "all" || med.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
      })
    );
  }, [searchTerm, selectedCategory]);

  const handleAddToCart = (medicine: Medicine) => {
    toast({
      title: "Ajouté au panier",
      description: `${medicine.name} a été ajouté à votre panier`,
      duration: 3000,
    });
  };
  
  // Fonction pour obtenir la bonne image pour chaque médicament
  const getMedicineImage = (medicine: Medicine) => {
    if (medicine.category && categoryImages[medicine.category]) {
      return categoryImages[medicine.category];
    }
    return "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=300&h=200"; // Image par défaut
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
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-[180px]">
                <div className="flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Catégorie" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Medicines list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedicines.map((medicine) => (
              <Card key={medicine.id} className="overflow-hidden">
                <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img 
                    src={getMedicineImage(medicine)} 
                    alt={medicine.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105"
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
                          navigate(`/medicine/${medicine.id}`);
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
