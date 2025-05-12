import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Clock, ChevronRight, Calendar, MessageCircle, Pill, Camera, Heart } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import ChatBubble from '@/components/ChatBubble';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import MapboxMap from '@/components/maps/MapboxMap';
import { Pharmacy } from '@/types/pharmacy';

// High-quality images for medications
const medicationImages = {
  paracetamol: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=300&auto=format&fit=crop",
  antibiotics: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=300&auto=format&fit=crop",
  vitamins: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=300&auto=format&fit=crop",
  inhaler: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=300&auto=format&fit=crop",
  map: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=800&auto=format&fit=crop",
};

// Dynamic pharmacy locations based on user location
const getNearbyPharmacies = (userLocation = { lat: 14.693425, lng: -17.447938 }): Pharmacy[] => {
  // Generate pharmacies around user location with small offsets
  return [
    {
      id: '1',
      name: 'Pharmacie Centrale',
      distance: '350m',
      status: 'Ouvert',
      closingTime: '20:00',
      isGuardDuty: false,
      lat: userLocation.lat + 0.002,
      lng: userLocation.lng + 0.001,
      address: '123 Rue Centrale'
    },
    {
      id: '2',
      name: 'Pharmacie de la Gare',
      distance: '1.2km',
      status: 'Ouvert',
      closingTime: '19:30',
      isGuardDuty: false,
      lat: userLocation.lat - 0.001,
      lng: userLocation.lng + 0.003,
      address: '45 Boulevard de la Gare'
    },
    {
      id: '3',
      name: 'Grande Pharmacie',
      distance: '2.1km',
      status: 'De garde',
      closingTime: '22:00',
      isGuardDuty: true,
      lat: userLocation.lat - 0.003,
      lng: userLocation.lng - 0.002,
      address: '78 Avenue Principale'
    },
  ];
};

// Dummy data for popular products
const popularProducts = [
  {
    id: '1',
    name: 'Paracétamol',
    description: 'Antidouleur et antipyrétique',
    price: '3,95 €',
    image: medicationImages.paracetamol,
    requiresPrescription: false
  },
  {
    id: '2',
    name: 'Amoxicilline',
    description: 'Antibiotique à large spectre',
    price: '8,50 €',
    image: medicationImages.antibiotics,
    requiresPrescription: true
  },
  {
    id: '3',
    name: 'Vitamine D',
    description: 'Complément nutritionnel',
    price: '12,99 €',
    image: medicationImages.vitamins,
    requiresPrescription: false
  },
  {
    id: '4',
    name: 'Ventoline',
    description: 'Bronchodilatateur pour asthme',
    price: '5,65 €',
    image: medicationImages.inhaler,
    requiresPrescription: true
  }
];

// Dummy data for health articles
const healthArticles = [
  {
    id: '1',
    title: 'Les vaccins COVID-19: Ce que vous devez savoir',
    category: 'COVID-19',
    image: 'https://images.unsplash.com/photo-1607326957431-29d25d2b386f?q=80&w=400&auto=format&fit=crop',
    excerpt: 'Découvrez les dernières informations sur l\'efficacité des vaccins.'
  },
  {
    id: '2',
    title: 'Comprendre les différentes options contre la douleur',
    category: 'Santé',
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=400&auto=format&fit=crop',
    excerpt: 'Guide pour choisir le meilleur médicament anti-douleur.'
  },
  {
    id: '3',
    title: 'Santé cardiaque: Conseils de prévention',
    category: 'Bien-être',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=400&auto=format&fit=crop',
    excerpt: 'Simples changements de mode de vie pour un cœur plus sain.'
  },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [nearbyPharmacies, setNearbyPharmacies] = useState(getNearbyPharmacies());
  
  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(userPos);
          setNearbyPharmacies(getNearbyPharmacies(userPos));
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    }
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleScanPrescription = () => {
    navigate('/scan');
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="w-24 h-24 rounded-full bg-medifinder-light flex items-center justify-center mb-6 animate-float">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5.5C8 4.11929 9.11929 3 10.5 3H13.5C14.8807 3 16 4.11929 16 5.5V8.5C16 9.88071 14.8807 11 13.5 11H10.5C9.11929 11 8 9.88071 8 8.5V5.5Z" fill="#4CD9AD"/>
            <path d="M8 15.5C8 14.1193 9.11929 13 10.5 13H13.5C14.8807 13 16 14.1193 16 15.5V18.5C16 19.8807 14.8807 21 13.5 21H10.5C9.11929 21 8 19.8807 8 18.5V15.5Z" fill="#4CD9AD"/>
            <path d="M3 10.5C3 9.11929 4.11929 8 5.5 8H8.5C9.88071 8 11 9.11929 11 10.5V13.5C11 14.8807 9.88071 16 8.5 16H5.5C4.11929 16 3 14.8807 3 13.5V10.5Z" fill="#4CD9AD"/>
            <path d="M13 10.5C13 9.11929 14.1193 8 15.5 8H18.5C19.8807 8 21 9.11929 21 10.5V13.5C21 14.8807 19.8807 16 18.5 16H15.5C14.1193 16 13 14.8807 13 13.5V10.5Z" fill="#4CD9AD"/>
          </svg>
        </div>
        <h1 className="text-2xl font-bold mb-2 text-medifinder-primary">MediFinder</h1>
        <p className="text-gray-600">Chargement de vos pharmacies à proximité...</p>
      </div>
    );
  }

  const handlePharmacySelect = (id: string) => {
    setSelectedPharmacyId(id);
  };

  return (
    <div className="pb-24 pt-0 overflow-x-hidden max-w-full">
      {/* Header - using our improved HeaderBar */}
      <HeaderBar 
        showMenu
        showLogo
        showNotification
        showAvatar
        className="sticky top-0 bg-white shadow-sm z-40"
      />

      {/* Hero section with search */}
      <div className="bg-medifinder-primary text-white px-5 pt-5 pb-10 rounded-b-3xl shadow-md">
        <h1 className="text-2xl font-bold mb-2">Trouvez vos médicaments</h1>
        <p className="text-sm opacity-90 mb-6">Localisez les pharmacies avec le médicament dont vous avez besoin</p>
        
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            placeholder="Rechercher un médicament..."
            className="w-full bg-white text-gray-800 px-5 py-4 pr-12 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button 
            type="submit" 
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-medifinder-primary text-white p-2 rounded-lg"
          >
            <Search size={20} />
          </button>
        </form>
      </div>

      {/* Map Preview with Pharmacies Nearby */}
      <div className="px-5 -mt-5">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="relative rounded-t-xl overflow-hidden">
            <MapboxMap
              pharmacies={nearbyPharmacies}
              selectedPharmacyId={selectedPharmacyId}
              onPharmacySelect={handlePharmacySelect}
              initialCenter={userLocation}
            />

            {/* Scan button - now positioned on the right side with transparency */}
            <Link to="/scan" className="absolute top-3 right-3 z-10">
              <Button 
                variant="default" 
                className="bg-medifinder-primary hover:bg-medifinder-dark gap-2 shadow-lg opacity-80 hover:opacity-100 transition-opacity"
              >
                <Camera size={18} />
                <span>Scanner une ordonnance</span>
              </Button>
            </Link>
          </div>
          
          <div className="p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-lg text-medifinder-dark">Pharmacies à proximité</h2>
              <Link to="/pharmacies" className="text-medifinder-primary text-sm font-medium flex items-center">
                Voir tout <ChevronRight size={16} />
              </Link>
            </div>
            
            <div className="space-y-3">
              {nearbyPharmacies.map(pharmacy => (
                <Card 
                  key={pharmacy.id} 
                  className={`overflow-hidden hover:shadow-md transition-shadow ${
                    selectedPharmacyId === pharmacy.id ? 'ring-2 ring-medifinder-primary' : ''
                  }`}
                  onClick={() => handlePharmacySelect(pharmacy.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center">
                      <div className="bg-medifinder-light p-3 rounded-lg mr-3">
                        <MapPin className="text-medifinder-primary h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h3 className="font-medium">{pharmacy.name}</h3>
                          <Badge variant={pharmacy.isGuardDuty ? "default" : "outline"} className={pharmacy.isGuardDuty ? "bg-medifinder-tertiary" : ""}>
                            {pharmacy.status}
                          </Badge>
                        </div>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <MapPin className="h-3 w-3 mr-1 inline" /> {pharmacy.distance} &middot;
                          <Clock className="h-3 w-3 mx-1 inline" /> Ferme à {pharmacy.closingTime}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Buttons */}
      <div className="mt-6 px-5">
        <div className="grid grid-cols-4 gap-2">
          <Link to="/search" className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm">
            <div className="w-12 h-12 rounded-full bg-medifinder-light flex items-center justify-center mb-2">
              <Pill className="text-medifinder-primary h-6 w-6" />
            </div>
            <span className="text-xs text-center">Médicaments</span>
          </Link>
          
          <Link to="/scan" className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm">
            <div className="w-12 h-12 rounded-full bg-medifinder-primary flex items-center justify-center mb-2 animate-pulse-slow">
              <Camera className="text-white h-6 w-6" />
            </div>
            <span className="text-xs text-center font-medium text-medifinder-primary">Ordonnance</span>
          </Link>
          
          <Link to="/medication-tracker" className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm">
            <div className="w-12 h-12 rounded-full bg-medifinder-light flex items-center justify-center mb-2">
              <Calendar className="text-medifinder-primary h-6 w-6" />
            </div>
            <span className="text-xs text-center">Traitements</span>
          </Link>
          
          <Link to="/health-tips" className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm">
            <div className="w-12 h-12 rounded-full bg-medifinder-light flex items-center justify-center mb-2">
              <Heart className="text-medifinder-primary h-6 w-6" />
            </div>
            <span className="text-xs text-center">Santé</span>
          </Link>
        </div>
      </div>

      {/* Popular Products */}
      <div className="mt-6 px-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg text-medifinder-dark">Médicaments populaires</h2>
          <Link to="/search" className="text-medifinder-primary text-sm font-medium flex items-center">
            Voir tout <ChevronRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {popularProducts.slice(0, 4).map(product => (
            <Link to={`/product/${product.id}`} key={product.id}>
              <Card className="overflow-hidden hover:shadow-md transition-all hover:-translate-y-1 h-full">
                <div className="aspect-square overflow-hidden bg-gray-50">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-sm">{product.name}</h3>
                    {product.requiresPrescription && (
                      <Badge variant="outline" className="text-[10px] h-5 bg-gray-50">Ordonnance</Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{product.description}</p>
                  <p className="text-medifinder-primary font-bold mt-2">{product.price}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Premium Banner */}
      <div className="mx-5 my-6">
        <Link to="/subscription">
          <div className="bg-gradient-to-r from-medifinder-dark to-medifinder-primary rounded-xl p-5 text-white flex items-center justify-between shadow-lg">
            <div>
              <h3 className="font-bold text-lg">MediFinder Premium</h3>
              <p className="text-sm mt-1 opacity-90">Livraison illimitée et conseils santé personnalisés</p>
            </div>
            <div className="bg-white text-medifinder-primary font-bold px-3 py-1 rounded-full text-xs">
              -50%
            </div>
          </div>
        </Link>
      </div>

      {/* Health Articles */}
      <div className="px-5 pb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg text-medifinder-dark">Conseils Santé</h2>
          <Link to="/health-tips" className="text-medifinder-primary text-sm font-medium flex items-center">
            Voir tout <ChevronRight size={16} />
          </Link>
        </div>
        
        <div className="space-y-4">
          {healthArticles.map(article => (
            <Link to={`/health-tips/${article.id}`} key={article.id}>
              <Card className="overflow-hidden hover:shadow-md transition-all">
                <div className="flex">
                  <div className="h-24 w-24 flex-shrink-0">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardContent className="p-3 flex-1">
                    <Badge className="mb-2 bg-medifinder-light text-medifinder-primary">
                      {article.category}
                    </Badge>
                    <h3 className="font-medium text-sm line-clamp-2">{article.title}</h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{article.excerpt}</p>
                  </CardContent>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* NavBar and ChatBubble */}
      <NavBar />
      <ChatBubble />
    </div>
  );
};

export default HomePage;
