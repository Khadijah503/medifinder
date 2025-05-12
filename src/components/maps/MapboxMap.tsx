
import React, { useRef, useEffect, useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// This is a component-level token. In production, this should be stored securely
// and retrieved via environment variables or a backend service
mapboxgl.accessToken = 'pk.eyJ1IjoibW91aGFjaXNzZSIsImEiOiJjbWFrdWV6eHUwMmFpMmlzZG1zbWllY3l1In0.DYeYwu-TZO0ao8ODrEPOLw';

interface Pharmacy {
  id: string;
  name: string;
  address?: string;
  distance: string;
  status: string;
  closingTime: string;
  isGuardDuty: boolean;
  lat: number;
  lng: number;
}

interface GoogleStyleMapProps {
  pharmacies?: Pharmacy[];
  selectedPharmacyId?: string | null;
  onPharmacySelect?: (id: string) => void;
  height?: string;
  initialCenter?: { lat: number; lng: number } | null;
}

const GoogleStyleMap: React.FC<GoogleStyleMapProps> = ({
  pharmacies = [],
  selectedPharmacyId = null,
  onPharmacySelect = () => {},
  height = '250px',
  initialCenter = null
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<{[key: string]: mapboxgl.Marker}>({});
  const userMarkerRef = useRef<mapboxgl.Marker | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [geolocateInitiated, setGeolocateInitiated] = useState(false);
  const { toast } = useToast();

  // Default center - Dakar, Senegal
  const defaultCenter = initialCenter || { lat: 14.693425, lng: -17.447938 };

  // Function to get user location
  const getUserLocation = () => {
    setGeolocateInitiated(true);
    
    try {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const userPos = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };
            console.log("Geolocation successful:", userPos);
            setUserLocation(userPos);
            setLocationError(null);
            
            // If map is already loaded, update the user marker and center
            if (mapRef.current && mapLoaded) {
              updateUserMarker(userPos);
              mapRef.current.flyTo({
                center: [userPos.lng, userPos.lat],
                zoom: 15,
                essential: true
              });
            }
          },
          (error) => {
            console.error("Geolocation error:", error);
            setLocationError(`Erreur de localisation: ${error.message}`);
            toast({
              title: "Erreur de localisation",
              description: `Votre position n'a pas pu être déterminée: ${error.message}`,
              variant: "destructive"
            });
          },
          {
            enableHighAccuracy: true, // Try to get the most accurate position
            timeout: 10000,          // Time to wait before giving up
            maximumAge: 0            // Don't use cached position
          }
        );
      } else {
        setLocationError("La géolocalisation n'est pas supportée par votre navigateur");
      }
    } catch (error) {
      console.error("Geolocation exception:", error);
      setLocationError("Une erreur inattendue est survenue lors de la géolocalisation");
    }
  };

  // Update user marker on map
  const updateUserMarker = (position: { lat: number, lng: number }) => {
    if (!mapRef.current) return;
    
    // Remove existing user marker if any
    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
    }
    
    // Create custom element for user marker with pulsing effect
    const userMarkerEl = document.createElement('div');
    userMarkerEl.className = 'user-marker';
    userMarkerEl.innerHTML = `
      <div class="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
        <div class="w-2 h-2 rounded-full bg-white"></div>
      </div>
      <div class="absolute w-12 h-12 -top-6 -left-6 rounded-full border-2 border-blue-400 animate-ping opacity-30"></div>
    `;
    
    // Create and add the user marker to the map
    userMarkerRef.current = new mapboxgl.Marker(userMarkerEl)
      .setLngLat([position.lng, position.lat])
      .addTo(mapRef.current);
      
    // Add popup to user marker
    new mapboxgl.Popup({ offset: 25 })
      .setLngLat([position.lng, position.lat])
      .setHTML('<div class="p-2"><strong>Votre position</strong></div>')
      .addTo(mapRef.current);
  };

  // Initialize the map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    console.log("Initializing Mapbox map...");
    
    try {
      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: 'mapbox://styles/mapbox/streets-v12', // Updated to newest style
        center: [defaultCenter.lng, defaultCenter.lat],
        zoom: 13,
        pitchWithRotate: true,
        attributionControl: true,
        doubleClickZoom: true, // Enable double-click zoom
        dragRotate: true,     // Enable drag to rotate
        dragPan: true,        // Enable drag to pan
        scrollZoom: true      // Enable scroll zoom
      });

      mapRef.current = map;

      // Add navigation controls (zoom, rotation, compass)
      map.addControl(new mapboxgl.NavigationControl(), 'top-right');
      
      // Add fullscreen control
      map.addControl(new mapboxgl.FullscreenControl(), 'top-right');
      
      // Add geolocate control with better configuration
      const geolocateControl = new mapboxgl.GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true,
          timeout: 6000
        },
        trackUserLocation: true,
        showUserHeading: true,
        showAccuracyCircle: true
      });
      
      map.addControl(geolocateControl, 'top-right');

      // Map load event
      map.on('load', () => {
        console.log("Map loaded successfully!");
        setMapLoaded(true);
        setMapError(null);

        // Add 3D buildings layer for visual enhancement
        try {
          // Check if the map has the composite source
          if (map.getSource('composite')) {
            // Add 3D building layer
            map.addLayer({
              'id': '3d-buildings',
              'source': 'composite',
              'source-layer': 'building',
              'filter': ['==', 'extrude', 'true'],
              'type': 'fill-extrusion',
              'minzoom': 13,
              'paint': {
                'fill-extrusion-color': '#ddd',
                'fill-extrusion-height': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  15,
                  0,
                  15.05,
                  ['get', 'height']
                ],
                'fill-extrusion-base': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  15,
                  0,
                  15.05,
                  ['get', 'min_height']
                ],
                'fill-extrusion-opacity': 0.6
              }
            });
          }
          
          // Add points of interest layer
          map.addLayer({
            'id': 'poi-labels',
            'type': 'symbol',
            'source': 'composite',
            'source-layer': 'poi_label',
            'minzoom': 13,
            'filter': [
              'all',
              ['has', 'name'],
              ['in', 'type', 'Hospital', 'Pharmacy', 'Doctor', 'Clinic', 'School', 'Park', 'Restaurant', 'Cafe']
            ],
            'layout': {
              'text-field': ['get', 'name'],
              'text-font': ['Open Sans Regular'],
              'text-size': 11,
              'text-offset': [0, 0.6],
              'text-anchor': 'top',
              'icon-image': ['get', 'maki'],
              'text-max-width': 9
            },
            'paint': {
              'text-color': '#666',
              'text-halo-color': 'rgba(255,255,255,0.95)',
              'text-halo-width': 1.5
            }
          });
        } catch (error) {
          console.warn("Could not add 3D buildings or POI layer:", error);
          // Non-critical error, map will still function
        }

        // Get user location if not already initiated
        if (!geolocateInitiated) {
          getUserLocation();
        }
      });

      // Map error handling
      map.on('error', (e) => {
        console.error('Map error:', e.error);
        setMapError(`Erreur de carte: ${e.error.message}`);
        setMapLoaded(false);
        
        toast({
          title: "Erreur de carte",
          description: `La carte n'a pas pu charger correctement: ${e.error.message}`,
          variant: "destructive"
        });
      });

      // Enable better debug logging for interactions
      map.on('zoom', () => {
        console.log("Map zoom:", map.getZoom());
      });

      map.on('move', () => {
        console.log("Map moved:", map.getCenter());
      });
      
      // Add click event to show coordinates (useful for debugging)
      map.on('click', (e) => {
        console.log("Map clicked at:", e.lngLat);
      });

      // Clean up when component unmounts
      return () => {
        console.log("Cleaning up map resources");
        Object.values(markersRef.current).forEach(marker => marker.remove());
        markersRef.current = {};
        
        if (userMarkerRef.current) {
          userMarkerRef.current.remove();
        }
        
        if (mapRef.current) {
          mapRef.current.remove();
          mapRef.current = null;
        }
      };
    } catch (error) {
      console.error("Error creating map:", error);
      setMapError(error instanceof Error ? error.message : "Unknown error creating map");
      setMapLoaded(false);
      
      toast({
        title: "Erreur d'initialisation",
        description: "La carte n'a pas pu être initialisée correctement. Veuillez recharger la page.",
        variant: "destructive"
      });
    }
  }, [toast, defaultCenter.lat, defaultCenter.lng, geolocateInitiated]);

  // Update pharmacy markers
  useEffect(() => {
    if (!mapRef.current || !mapLoaded) return;
    
    try {
      console.log("Updating pharmacy markers");

      // Clear existing markers
      Object.values(markersRef.current).forEach(marker => marker.remove());
      markersRef.current = {};

      // Add new markers
      pharmacies.forEach(pharmacy => {
        // Create custom element for the marker
        const el = document.createElement('div');
        el.className = 'pharmacy-marker';
        el.innerHTML = `
          <div class="${
            pharmacy.isGuardDuty
                ? 'bg-medifinder-primary text-white'
                : pharmacy.status === 'Fermé'
                    ? 'bg-gray-300 text-gray-500'
                    : 'bg-white text-medifinder-primary'
        } w-8 h-8 rounded-full flex items-center justify-center shadow-md border-2 border-white ${
            selectedPharmacyId === pharmacy.id ? 'ring-2 ring-medifinder-primary scale-125' : ''
        }">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
          ${selectedPharmacyId === pharmacy.id ?
            `<div class="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 bg-white rounded-md shadow-md text-xs whitespace-nowrap z-30">
              ${pharmacy.name}
            </div>` : ''}
        `;

        // Add click event to the marker
        el.onclick = () => handlePharmacyClick(pharmacy.id);

        // Create popup with pharmacy information
        const popup = new mapboxgl.Popup({ offset: 25 })
          .setHTML(`
            <div class="p-2">
              <h3 class="font-bold">${pharmacy.name}</h3>
              <p class="text-sm">${pharmacy.status} ${pharmacy.isGuardDuty ? '(De garde)' : ''}</p>
              <p class="text-sm">Ferme à ${pharmacy.closingTime}</p>
            </div>
          `);

        // Create and add the marker to the map
        const marker = new mapboxgl.Marker(el)
            .setLngLat([pharmacy.lng, pharmacy.lat])
            .setPopup(popup)
            .addTo(mapRef.current!);

        // Store the marker reference
        markersRef.current[pharmacy.id] = marker;
      });
    } catch (error) {
      console.error("Error updating pharmacy markers:", error);
      toast({
        title: "Erreur de marqueurs",
        description: "Les pharmacies n'ont pas pu être affichées sur la carte.",
        variant: "destructive"
      });
    }
  }, [pharmacies, selectedPharmacyId, mapLoaded, toast]);

  // Update when a pharmacy is selected
  useEffect(() => {
    if (!mapRef.current || !mapLoaded || !selectedPharmacyId) return;

    try {
      // Find the selected pharmacy
      const pharmacy = pharmacies.find(p => p.id === selectedPharmacyId);
      if (pharmacy) {
        console.log("Centering on selected pharmacy:", pharmacy.name);
        // Center the map on the selected pharmacy
        mapRef.current.flyTo({
          center: [pharmacy.lng, pharmacy.lat],
          zoom: 16,
          essential: true
        });
      }
    } catch (error) {
      console.error("Error focusing on selected pharmacy:", error);
    }
  }, [selectedPharmacyId, pharmacies, mapLoaded]);

  const handlePharmacyClick = (id: string) => {
    console.log("Pharmacy clicked:", id);
    onPharmacySelect(id);

    toast({
      title: "Pharmacie sélectionnée",
      description: "Cliquez sur le bouton d'itinéraire pour y accéder",
    });
  };

  const handleGetDirections = (pharmacy: Pharmacy) => {
    console.log("Getting directions to:", pharmacy.name);
    
    try {
      // Build directions URL
      const mapUrl = userLocation
          ? `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${pharmacy.lat},${pharmacy.lng}`
          : `https://www.google.com/maps/search/?api=1&query=${pharmacy.lat},${pharmacy.lng}`;

      // Open in new tab/window
      window.open(mapUrl, '_blank');
      
      toast({
        title: "Itinéraire",
        description: `Ouverture de l'itinéraire vers ${pharmacy.name}`,
      });
    } catch (error) {
      console.error("Error opening directions:", error);
      toast({
        title: "Erreur d'itinéraire",
        description: "L'itinéraire n'a pas pu être ouvert.",
        variant: "destructive"
      });
    }
  };

  // Force retry geolocation
  const handleRetryGeolocation = () => {
    getUserLocation();
  };

  const selectedPharmacy = pharmacies.find(p => p.id === selectedPharmacyId);

  // Retry map loading if it failed
  const handleRetryMapLoad = () => {
    setMapLoaded(false);
    setMapError(null);
    
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
    
    // Force re-render to trigger useEffect again
    setTimeout(() => {
      if (mapContainerRef.current) {
        const parentNode = mapContainerRef.current.parentNode;
        if (parentNode) {
          const clone = mapContainerRef.current.cloneNode(true);
          parentNode.replaceChild(clone, mapContainerRef.current);
          mapContainerRef.current = clone as HTMLDivElement;
        }
      }
    }, 100);
  };

  return (
    <div className="w-full relative rounded-lg overflow-hidden" style={{ height }}>
      {/* Loading state */}
      {!mapLoaded && !mapError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-medifinder-primary mb-4"></div>
            <p className="text-sm text-gray-500">Chargement de la carte...</p>
          </div>
        </div>
      )}
      
      {/* Error state */}
      {mapError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="flex flex-col items-center text-center px-4">
            <div className="rounded-full h-12 w-12 bg-red-100 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-red-500 font-medium mb-2">Erreur de chargement de la carte</p>
            <p className="text-sm text-gray-500 mb-4">{mapError}</p>
            <Button 
              onClick={handleRetryMapLoad} 
              className="bg-medifinder-primary hover:bg-medifinder-dark"
            >
              Réessayer
            </Button>
          </div>
        </div>
      )}
      
      {/* Map container */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0"
        style={{ width: '100%', height: '100%', display: mapError ? 'none' : 'block' }}
        data-testid="map-container"
      />

      {/* Location error message */}
      {locationError && mapLoaded && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-30 bg-white p-2 rounded-md shadow-md text-xs text-gray-700 max-w-xs text-center">
          <p>{locationError}</p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2 text-xs h-7" 
            onClick={handleRetryGeolocation}
          >
            Réessayer la localisation
          </Button>
        </div>
      )}

      {/* Directions button */}
      {selectedPharmacy && mapLoaded && !mapError && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30">
          <Button
            onClick={() => handleGetDirections(selectedPharmacy)}
            className="bg-medifinder-primary hover:bg-medifinder-dark shadow-lg"
          >
            <Navigation size={16} className="mr-2" />
            Itinéraire vers {selectedPharmacy.name}
          </Button>
        </div>
      )}
    </div>
  );
};

export default GoogleStyleMap;
