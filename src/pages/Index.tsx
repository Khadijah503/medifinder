
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { pharmacies } from "@/data/mockData";
import { Pharmacy } from "@/types";
import { Camera, Navigation, Clock, Phone } from "lucide-react";

const Index: React.FC = () => {
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);

  return (
    <AppLayout>
      <div className="md:pl-56">
        {/* Map Placeholder - In a real app, this would be a Google Maps integration */}
        <div className="relative bg-gray-100 w-full h-[calc(100vh-10rem)] md:h-[calc(100vh-4rem)]">
          <div className="h-full w-full bg-gray-200 flex items-center justify-center">
            <div className="text-gray-500">
              Carte interactive des pharmacies à proximité
              {/* En production, intégrez ici Google Maps ou OpenStreetMap */}
            </div>

            {/* Pharmacy markers */}
            {pharmacies.map((pharmacy) => (
              <div
                key={pharmacy.id}
                className={`absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer
                  ${pharmacy.id === "ph2" ? "top-1/3 left-1/2" : ""}
                  ${pharmacy.id === "ph3" ? "top-1/2 left-2/3" : ""}`}
                style={{
                  marginLeft: pharmacy.id === "ph1" ? "-50px" : pharmacy.id === "ph3" ? "50px" : "0"
                }}
                onClick={() => setSelectedPharmacy(pharmacy)}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white
                  ${pharmacy.isOpen ? (pharmacy.isGuard ? "bg-medifinder-warning" : "bg-medifinder-primary") : "bg-gray-400"}`}>
                  <span className="text-xs font-bold">P</span>
                </div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
              </div>
            ))}
          </div>

          {/* Scan prescription floating button */}
          <div className="absolute top-4 right-4">
            <Button className="bg-medifinder-primary hover:bg-medifinder-accent flex items-center">
              <Camera className="mr-2 h-4 w-4" />
              <span>Scanner une ordonnance</span>
            </Button>
          </div>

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
      </div>
    </AppLayout>
  );
};

export default Index;
