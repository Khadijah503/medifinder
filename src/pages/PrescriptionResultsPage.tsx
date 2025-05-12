import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Check, X } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import MapboxMap from '@/components/maps/MapboxMap';

interface Pharmacy {
  id: string;
  name: string;
  distance: string;
  closingTime: string;
  address: string;
  hasAllMedications: boolean;
  lat: number;
  lng: number;
  status: string;
  isGuardDuty: boolean;
}

interface Medication {
  id: string;
  name: string;
  price: number;
  available: boolean;
  image?: string;
  dosage?: string;
  quantity?: string;
}

const PrescriptionResultsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [selectedPharmacy, setSelectedPharmacy] = useState<string | null>(null);
  const [deliveryOption, setDeliveryOption] = useState<'pickup' | 'delivery'>('pickup');
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  
  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    }
  }, []);
  
  // Mock data - in a real app, this would come from the scan results via location.state
  const medications: Medication[] = [
    {
      id: '1',
      name: 'Paracétamol 500mg',
      price: 1500,
      available: true,
      dosage: '500mg',
      quantity: '20 comprimés',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=200&auto=format&fit=crop'
    },
    {
      id: '2',
      name: 'Amoxicilline 1g',
      price: 3500,
      available: true,
      dosage: '1g',
      quantity: '12 comprimés',
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=200&auto=format&fit=crop'
    },
    {
      id: '3',
      name: 'Doliprane 1000mg',
      price: 2000,
      available: true,
      dosage: '1000mg',
      quantity: '8 sachets',
      image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=200&auto=format&fit=crop'
    }
  ];

  const pharmacies: Pharmacy[] = [
    {
      id: '1',
      name: 'Pharmacie La Méditerranée',
      distance: '350m',
      closingTime: '20:00',
      address: '123 Avenue de la Liberté, Marseille',
      hasAllMedications: true,
      lat: userLocation?.lat ? userLocation.lat + 0.002 : 43.296482 + 0.002,
      lng: userLocation?.lng ? userLocation.lng + 0.001 : 5.369780 + 0.001,
      status: 'Ouvert',
      isGuardDuty: false
    },
    {
      id: '2',
      name: 'Pharmacie des Platanes',
      distance: '1.2km',
      closingTime: '19:30',
      address: '45 Rue du Commerce, Marseille',
      hasAllMedications: true,
      lat: userLocation?.lat ? userLocation.lat - 0.001 : 43.296482 - 0.001,
      lng: userLocation?.lng ? userLocation.lng + 0.003 : 5.369780 + 0.003,
      status: 'Ouvert',
      isGuardDuty: false
    },
    {
      id: '3',
      name: 'Pharmacie de Gibbes',
      distance: '2.1km',
      closingTime: '22:00',
      address: '78 Boulevard Principal, Marseille',
      hasAllMedications: false,
      lat: userLocation?.lat ? userLocation.lat - 0.003 : 43.296482 - 0.003,
      lng: userLocation?.lng ? userLocation.lng - 0.002 : 5.369780 - 0.002,
      status: 'De garde',
      isGuardDuty: true
    },
    {
      id: '4',
      name: 'Pharmacie des Rosiers',
      distance: '1.8km',
      closingTime: '21:00',
      address: '15 Rue des Rosiers, Marseille',
      hasAllMedications: true,
      lat: userLocation?.lat ? userLocation.lat + 0.001 : 43.296482 + 0.001,
      lng: userLocation?.lng ? userLocation.lng - 0.003 : 5.369780 - 0.003,
      status: 'Ouvert',
      isGuardDuty: false
    },
    {
      id: '5',
      name: 'Pharmacie Saint-Gabriel-Parez',
      distance: '2.5km',
      closingTime: '20:30',
      address: '30 Boulevard Saint-Gabriel, Marseille',
      hasAllMedications: true,
      lat: userLocation?.lat ? userLocation.lat - 0.002 : 43.296482 - 0.002,
      lng: userLocation?.lng ? userLocation.lng + 0.002 : 5.369780 + 0.002,
      status: 'Ouvert',
      isGuardDuty: false
    }
  ];

  const totalPrice = medications
    .filter(med => med.available)
    .reduce((sum, med) => sum + med.price, 0);

  const handleSelectPharmacy = (id: string) => {
    setSelectedPharmacy(id);
  };

  const handleProceed = () => {
    if (!selectedPharmacy) {
      toast({
        title: "Sélection requise",
        description: "Veuillez sélectionner une pharmacie pour continuer",
        variant: "destructive"
      });
      return;
    }

    // Add medications to cart
    const cartItems = medications.map(med => ({
      id: med.id,
      name: med.name,
      price: med.price,
      quantity: 1,
      image: med.image
    }));

    // Get existing cart or initialize empty array
    const existingCart = localStorage.getItem('cartItems') 
      ? JSON.parse(localStorage.getItem('cartItems') || '[]')
      : [];
    
    // Merge new items with existing cart
    const updatedCart = [...existingCart, ...cartItems];
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));

    // Show success message
    toast({
      title: "Médicaments ajoutés au panier",
      description: `${medications.length} médicaments ajoutés au panier`,
    });

    if (deliveryOption === 'delivery') {
      // Show rating dialog
      setShowRating(true);
    } else {
      // Go to cart
      navigate('/cart');
    }
  };

  const handleRatingSubmit = () => {
    toast({
      title: "Merci pour votre évaluation!",
      description: `Vous avez donné ${rating}/5 étoiles à notre service.`
    });
    navigate('/cart');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderBar showBackButton title="Résultats de l'ordonnance" className="fixed top-0 left-0 right-0 z-30" />
      
      <div className="flex-1 px-4 pt-16 pb-20 overflow-auto">
        {/* Real Map with pharmacies */}
        <div className="relative h-48 rounded-lg mb-4 overflow-hidden">
          <MapboxMap
            pharmacies={pharmacies}
            selectedPharmacyId={selectedPharmacy}
            onPharmacySelect={setSelectedPharmacy}
            initialCenter={userLocation}
          />
        </div>
        
        {/* Medications list */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Médicaments prescrits ({medications.length})</h2>
          <div className="space-y-3">
            {medications.map(medication => (
              <div key={medication.id} className="bg-white rounded-lg shadow-sm p-3 flex items-center">
                {medication.image && (
                  <div className="h-16 w-16 mr-3 flex-shrink-0">
                    <img src={medication.image} alt={medication.name} className="h-full w-full object-cover rounded-md" />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-medium">{medication.name}</h3>
                  <p className="text-xs text-gray-500">{medication.dosage} - {medication.quantity}</p>
                  <p className="text-medifinder-primary font-semibold">{medication.price} FCFA</p>
                </div>
                <div>
                  {medication.available ? (
                    <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                      Disponible
                    </div>
                  ) : (
                    <div className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                      Non disponible
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Pharmacies list */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Pharmacies à proximité</h2>
          <div className="space-y-3">
            {pharmacies.map(pharmacy => (
              <Card 
                key={pharmacy.id} 
                className={`overflow-hidden ${
                  selectedPharmacy === pharmacy.id ? 'border-2 border-medifinder-primary' : ''
                }`}
                onClick={() => handleSelectPharmacy(pharmacy.id)}
              >
                <CardHeader className="p-4 pb-2">
                  <div className="flex justify-between">
                    <CardTitle className="text-base">{pharmacy.name}</CardTitle>
                    {pharmacy.hasAllMedications ? (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center">
                        <Check size={12} className="mr-1" /> Tous les médicaments
                      </span>
                    ) : (
                      <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full flex items-center">
                        <X size={12} className="mr-1" /> Il manque des médicaments
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-sm text-gray-600">{pharmacy.address}</p>
                  <div className="flex mt-2 text-sm text-gray-500">
                    <div className="flex items-center mr-4">
                      <MapPin size={14} className="mr-1" /> {pharmacy.distance}
                    </div>
                    <div className="flex items-center">
                      <Clock size={14} className="mr-1" /> Ferme à {pharmacy.closingTime}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Delivery options */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Options de livraison</h2>
          <div className="grid grid-cols-2 gap-3">
            <div 
              className={`bg-white p-4 rounded-lg shadow-sm flex flex-col items-center ${
                deliveryOption === 'pickup' ? 'border-2 border-medifinder-primary' : ''
              } cursor-pointer`}
              onClick={() => setDeliveryOption('pickup')}
            >
              <div className="h-10 w-10 rounded-full bg-medifinder-secondary flex items-center justify-center mb-2">
                <MapPin size={20} className="text-medifinder-primary" />
              </div>
              <h3 className="font-medium">Récupérer en pharmacie</h3>
              <p className="text-xs text-gray-500 text-center mt-1">Prêt dans 30 minutes</p>
            </div>
            
            <div 
              className={`bg-white p-4 rounded-lg shadow-sm flex flex-col items-center ${
                deliveryOption === 'delivery' ? 'border-2 border-medifinder-primary' : ''
              } cursor-pointer`}
              onClick={() => setDeliveryOption('delivery')}
            >
              <div className="h-10 w-10 rounded-full bg-medifinder-secondary flex items-center justify-center mb-2">
                <MapPin size={20} className="text-medifinder-primary" />
              </div>
              <h3 className="font-medium">Livraison à domicile</h3>
              <p className="text-xs text-gray-500 text-center mt-1">Livré en 2 heures</p>
            </div>
          </div>
        </div>
        
        {/* Summary */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Total:</span>
            <span className="font-bold">{totalPrice} FCFA</span>
          </div>
          {deliveryOption === 'delivery' && (
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Frais de livraison:</span>
              <span>1000 FCFA</span>
            </div>
          )}
          {deliveryOption === 'delivery' && (
            <div className="flex justify-between font-bold border-t pt-2">
              <span>Total avec livraison:</span>
              <span>{totalPrice + 1000} FCFA</span>
            </div>
          )}
        </div>
        
        {/* Action buttons */}
        <div className="mb-4">
          <Button
            className="w-full bg-medifinder-primary hover:bg-medifinder-primary/90"
            onClick={handleProceed}
          >
            {deliveryOption === 'pickup' ? 'Ajouter au panier' : 'Commander avec livraison'}
          </Button>
        </div>
      </div>
      
      {/* Rating dialog */}
      {showRating && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Évaluez notre service</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">Comment évaluez-vous votre expérience de livraison ?</p>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button 
                    key={star}
                    onClick={() => setRating(star)}
                    className={`text-2xl ${
                      rating >= star ? 'text-yellow-500' : 'text-gray-300'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowRating(false)}>
                Annuler
              </Button>
              <Button onClick={handleRatingSubmit}>
                Soumettre
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
      
      <NavBar />
    </div>
  );
};

export default PrescriptionResultsPage;
