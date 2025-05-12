
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { pharmacies, medicines } from "@/data/mockData";
import { Pharmacy, Medicine } from "@/types";
import { Camera, Navigation, Clock, Phone, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import GoogleMap from "@/components/maps/GoogleMap";

const Index: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [searchResults, setSearchResults] = useState<Medicine[]>([]);

  useEffect(() => {
    if (searchTerm.length > 0) {
      const results = medicines.filter(med => 
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.description.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 3); // Limit to 3 results
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchTerm]);

  const handleMarkerClick = (pharmacyId: string) => {
    const pharmacy = pharmacies.find(p => p.id === pharmacyId);
    if (pharmacy) {
      setSelectedPharmacy(pharmacy);
    }
  };

  return (
    <AppLayout hideSearch={true}>
      <div className="md:pl-56">
        {/* Search bar specific to homepage */}
        <div className="bg-medifinder-primary py-4">
          <div className="container mx-auto px-4">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher un médicament à Dakar..."
                className="pl-10 py-2 w-full rounded-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Live search results */}
            {searchResults.length > 0 && (
              <div className="absolute z-10 mt-1 w-full max-w-[calc(100%-2rem)] bg-white rounded-lg shadow-lg">
                {searchResults.map(medicine => (
                  <div 
                    key={medicine.id}
                    className="p-3 border-b last:border-b-0 hover:bg-gray-100 cursor-pointer"
                    onClick={() => navigate(`/medicine/${medicine.id}`)}
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-100 rounded-md mr-3 flex items-center justify-center">
                        <img src={medicine.image} alt={medicine.name} className="max-h-8 max-w-8" />
                      </div>
                      <div>
                        <p className="font-medium">{medicine.name}</p>
                        <p className="text-xs text-gray-500">{medicine.category}</p>
                      </div>
                      <p className="ml-auto font-bold">{medicine.price} FCFA</p>
                    </div>
                  </div>
                ))}
                <div className="p-2 text-center">
                  <Button 
                    variant="link" 
                    className="text-sm text-medifinder-primary"
                    onClick={() => navigate('/medicines')}
                  >
                    Voir tous les résultats
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Google Maps pour Dakar */}
        <div className="relative w-full h-[calc(100vh-14rem)] md:h-[calc(100vh-8rem)]">
          <GoogleMap 
            pharmacies={pharmacies} 
            onMarkerClick={handleMarkerClick} 
          />

          {/* Pharmacy details panel */}
          {selectedPharmacy && (
            <div className="absolute bottom-0 left-0 right-0 bg-white p-4 shadow-lg rounded-t-xl max-h-72 overflow-y-auto">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{selectedPharmacy.name}</h3>
                  <p className="text-sm text-gray-600">{selectedPharmacy.address}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8"
                  onClick={() => setSelectedPharmacy(null)}
                >
                  <span className="text-xl">&times;</span>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center">
                  <div className={`p-2 rounded-full ${selectedPharmacy.isOpen ? "bg-green-100" : "bg-red-100"} mr-2`}>
                    <Clock className={`h-4 w-4 ${selectedPharmacy.isOpen ? "text-green-600" : "text-red-600"}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Statut</p>
                    <p className={`text-sm ${selectedPharmacy.isOpen ? "text-green-600" : "text-red-600"}`}>
                      {selectedPharmacy.isOpen ? "Ouvert" : "Fermé"}
                      {selectedPharmacy.isGuard ? " (De garde)" : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-blue-100 mr-2">
                    <Phone className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Téléphone</p>
                    <a href={`tel:${selectedPharmacy.phone}`} className="text-sm text-blue-600">
                      {selectedPharmacy.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center mb-4">
                <div className="p-2 rounded-full bg-indigo-100 mr-2">
                  <Navigation className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Distance</p>
                  <p className="text-sm">{selectedPharmacy.distance} km • {selectedPharmacy.arrivalTime} min</p>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" className="flex-1 mr-2">Appeler</Button>
                <Button className="flex-1 bg-medifinder-primary hover:bg-medifinder-accent">Itinéraire</Button>
              </div>
            </div>
          )}
        </div>

        {/* Featured Medicines Section */}
        <div className="container mx-auto px-4 py-6">
          <h2 className="text-xl font-bold mb-4">Médicaments populaires</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {medicines.slice(0, 4).map(medicine => (
              <Card key={medicine.id} className="cursor-pointer" onClick={() => navigate(`/medicine/${medicine.id}`)}>
                <div className="h-24 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img 
                    src={medicine.category && categoryImages[medicine.category] 
                      ? categoryImages[medicine.category] 
                      : "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=300&h=200"}
                    alt={medicine.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium text-sm line-clamp-1">{medicine.name}</h3>
                  <p className="text-xs text-gray-500">{medicine.category}</p>
                  <p className="font-bold text-sm mt-1">{medicine.price} FCFA</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-4">
            <Button 
              variant="outline" 
              className="text-medifinder-primary"
              onClick={() => navigate('/medicines')}
            >
              Voir tous les médicaments
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

// Objet pour les images de médicaments par catégorie
const categoryImages = {
  "Antalgique": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=300&h=200",
  "Antibiotique": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&q=80&w=300&h=200",
  "Anti-inflammatoire": "https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=300&h=200", 
  "Bronchodilatateur": "https://images.unsplash.com/photo-1631549916768-4119b4123a21?auto=format&fit=crop&q=80&w=300&h=200",
  "Anti-acide": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=300&h=200",
};

export default Index;
