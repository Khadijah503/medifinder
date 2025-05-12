
import { useState } from 'react';
import { Search, MapPin, ChevronLeft, Clock, Star, Phone } from 'lucide-react';
import { SearchBar } from '@/components/SearchBar';
import { Navigation } from '@/components/Navigation';
import { cn } from '@/lib/utils';

// Données factices des pharmacies
const pharmacies = [
  {
    id: '1',
    name: 'Pharmacie Centrale',
    address: '123 Avenue de la République, Dakar',
    distance: 0.8,
    rating: 4.5,
    isOpen: true,
    phone: '+221 33 123 4567',
    hours: '08:00 - 22:00'
  },
  {
    id: '2',
    name: 'Pharmacie Saint-Louis',
    address: '45 Rue des Palmiers, Dakar',
    distance: 1.2,
    rating: 4.2,
    isOpen: true,
    phone: '+221 33 987 6543',
    hours: '08:30 - 21:00'
  },
  {
    id: '3',
    name: 'Pharmacie du Port',
    address: '78 Boulevard Maritime, Dakar',
    distance: 2.5,
    rating: 4.7,
    isOpen: false,
    phone: '+221 33 456 7890',
    hours: '09:00 - 20:00'
  }
];

const MapView = () => {
  const [selectedPharmacy, setSelectedPharmacy] = useState<string | null>(null);

  return (
    <div className="flex flex-col min-h-screen pb-16">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-medifinder-primary text-white px-4 py-3">
        <div className="flex items-center space-x-4">
          <button onClick={() => console.log('Go back')}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-semibold">Pharmacies à proximité</h1>
        </div>
      </header>

      {/* Map Container */}
      <div className="h-60 bg-gray-200 relative">
        {/* Placeholder pour la carte interactive */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-8 w-8 mb-2 mx-auto text-medifinder-primary" />
            <p className="text-sm text-gray-600">Carte interactive</p>
          </div>
        </div>

        {/* Search overlay */}
        <div className="absolute top-4 left-0 right-0 px-4">
          <SearchBar placeholder="Rechercher une pharmacie..." />
        </div>
      </div>

      {/* Pharmacies List */}
      <div className="flex-1 px-4 py-4 bg-white">
        <h2 className="text-lg font-medium mb-3 flex items-center">
          <MapPin className="h-5 w-5 mr-2 text-medifinder-primary" />
          Pharmacies à proximité
        </h2>

        <div className="space-y-3">
          {pharmacies.map((pharmacy) => (
            <div 
              key={pharmacy.id}
              className={cn(
                "medifinder-card p-4 cursor-pointer",
                selectedPharmacy === pharmacy.id && "ring-2 ring-medifinder-primary"
              )}
              onClick={() => setSelectedPharmacy(pharmacy.id === selectedPharmacy ? null : pharmacy.id)}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-medium">{pharmacy.name}</h3>
                <span className="bg-medifinder-light text-medifinder-primary text-xs px-2 py-1 rounded-full">
                  {pharmacy.distance} km
                </span>
              </div>
              
              <p className="text-sm text-gray-500 mt-1">{pharmacy.address}</p>
              
              <div className="flex items-center mt-2 text-sm">
                <div className={cn(
                  "mr-2 px-2 py-0.5 rounded-full text-xs",
                  pharmacy.isOpen ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                )}>
                  {pharmacy.isOpen ? "Ouvert" : "Fermé"}
                </div>
                
                <div className="flex items-center text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span className="ml-1">{pharmacy.rating}</span>
                </div>
              </div>
              
              {selectedPharmacy === pharmacy.id && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{pharmacy.hours}</span>
                  </div>
                  <div className="flex items-center text-sm text-medifinder-primary">
                    <Phone className="h-4 w-4 mr-2" />
                    <a href={`tel:${pharmacy.phone}`} className="underline">
                      {pharmacy.phone}
                    </a>
                  </div>
                  <button className="medifinder-button bg-medifinder-primary text-white w-full mt-3">
                    Voir les médicaments disponibles
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <Navigation />
    </div>
  );
};

export default MapView;
