
import React, { useState } from 'react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import PharmacyMap from '@/components/maps/PharmacyMap';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock } from 'lucide-react';

const pharmacies = [
  {
    id: '1',
    name: 'Pharmacie Centrale',
    address: 'Avenue de la République, Dakar',
    distance: '350m',
    status: 'Ouvert',
    closingTime: '20:00',
    isGuardDuty: false,
    lat: 14.693425,
    lng: -17.447938
  },
  {
    id: '2',
    name: 'Pharmacie de la Gare',
    address: 'Rue de la Gare, Dakar',
    distance: '1.2km',
    status: 'Ouvert',
    closingTime: '19:30',
    isGuardDuty: false,
    lat: 14.686707, 
    lng: -17.456741
  },
  {
    id: '3',
    name: 'Grande Pharmacie',
    address: 'Boulevard du Centenaire, Dakar',
    distance: '2.1km',
    status: 'De garde',
    closingTime: '22:00',
    isGuardDuty: true,
    lat: 14.704248, 
    lng: -17.465839
  },
  {
    id: '4',
    name: 'Pharmacie des Mamelles',
    address: 'Les Mamelles, Dakar',
    distance: '3.5km',
    status: 'Ouvert',
    closingTime: '19:00',
    isGuardDuty: false,
    lat: 14.714440, 
    lng: -17.472854
  },
  {
    id: '5',
    name: 'Pharmacie du Port',
    address: 'Zone Portuaire, Dakar',
    distance: '4.2km',
    status: 'Fermé',
    closingTime: '18:00',
    isGuardDuty: false,
    lat: 14.679331, 
    lng: -17.429414
  }
];

const PharmaciesPage = () => {
  const [selectedPharmacy, setSelectedPharmacy] = useState<string | null>(null);
  
  return (
    <div className="h-screen flex flex-col">
      <HeaderBar 
        showBackButton 
        title="Pharmacies à proximité" 
        className="fixed top-0 left-0 right-0 z-30" 
      />
      
      <div className="flex-1 pt-16 pb-20">
        <PharmacyMap 
          pharmacies={pharmacies} 
          selectedPharmacyId={selectedPharmacy}
          onPharmacySelect={(id) => setSelectedPharmacy(id)}
        />
        
        <div className="p-4">
          <h2 className="text-lg font-semibold mb-3">Pharmacies à proximité</h2>
          <div className="space-y-3 overflow-auto max-h-[calc(100vh-380px)]">
            {pharmacies.map(pharmacy => (
              <Card 
                key={pharmacy.id} 
                className={`overflow-hidden hover:shadow-md transition-shadow cursor-pointer ${
                  selectedPharmacy === pharmacy.id ? 'ring-2 ring-medifinder-primary' : ''
                }`}
                onClick={() => setSelectedPharmacy(pharmacy.id)}
              >
                <CardContent className="p-3">
                  <div className="flex items-center">
                    <div className={`
                      p-3 rounded-lg mr-3
                      ${pharmacy.isGuardDuty 
                        ? 'bg-medifinder-primary text-white' 
                        : pharmacy.status === 'Fermé' 
                          ? 'bg-gray-100 text-gray-500' 
                          : 'bg-medifinder-light text-medifinder-primary'
                      }
                    `}>
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium">{pharmacy.name}</h3>
                        <Badge 
                          variant={pharmacy.isGuardDuty 
                            ? "default" 
                            : pharmacy.status === 'Fermé' 
                              ? "destructive" 
                              : "outline"
                          } 
                          className={pharmacy.isGuardDuty ? "bg-medifinder-primary" : ""}
                        >
                          {pharmacy.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{pharmacy.address}</p>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <MapPin className="h-3 w-3 mr-1 inline" /> {pharmacy.distance} &middot;
                        <Clock className="h-3 w-3 mx-1 inline" /> 
                        {pharmacy.status === 'Fermé' 
                          ? 'Fermé' 
                          : `Ferme à ${pharmacy.closingTime}`
                        }
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <NavBar />
    </div>
  );
};

export default PharmaciesPage;
