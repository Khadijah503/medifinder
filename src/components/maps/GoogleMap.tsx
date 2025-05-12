
import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

interface GoogleMapProps {
  pharmacies?: Array<{
    id: string;
    name: string;
    location: { lat: number; lng: number };
    isOpen: boolean;
    isGuard: boolean;
  }>;
  onMarkerClick?: (pharmacyId: string) => void;
}

const GoogleMap: React.FC<GoogleMapProps> = ({ pharmacies = [], onMarkerClick }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    // Fonction pour initialiser la carte
    const initializeMap = () => {
      if (!mapRef.current || typeof window.google === 'undefined') return;

      // Centre sur Dakar, Sénégal
      const dakarLocation = { lat: 14.716677, lng: -17.467686 };
      
      // Options de la carte
      const mapOptions = {
        center: dakarLocation,
        zoom: 13,
        mapId: 'DEMO_MAP_ID',
        mapTypeControl: false,
        fullscreenControl: false,
        streetViewControl: false,
        zoomControl: true,
        zoomControlOptions: {
          position: window.google.maps.ControlPosition.RIGHT_TOP
        }
      };

      // Création de la carte
      mapInstanceRef.current = new window.google.maps.Map(mapRef.current, mapOptions);

      // Ajout des marqueurs pour les pharmacies
      pharmacies.forEach(pharmacy => {
        const markerIcon = {
          path: window.google.maps.SymbolPath.CIRCLE,
          fillColor: pharmacy.isOpen 
            ? (pharmacy.isGuard ? '#f59e0b' : '#10b981') // Warning color for guard, primary for open
            : '#9ca3af', // Grey for closed
          fillOpacity: 1,
          strokeWeight: 1,
          strokeColor: '#ffffff',
          scale: 10,
        };

        const marker = new window.google.maps.Marker({
          position: pharmacy.location,
          map: mapInstanceRef.current,
          title: pharmacy.name,
          icon: markerIcon,
          animation: window.google.maps.Animation.DROP
        });

        // InfoWindow pour afficher des détails au survol
        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="padding: 8px; max-width: 200px;">
              <h3 style="font-weight: bold; margin-bottom: 4px;">${pharmacy.name}</h3>
              <p style="font-size: 12px; margin: 0;">
                ${pharmacy.isOpen 
                  ? `<span style="color: #10b981;">● Ouvert</span>` 
                  : `<span style="color: #ef4444;">● Fermé</span>`}
                ${pharmacy.isGuard 
                  ? `<span style="background: #f59e0b; color: white; padding: 2px 6px; border-radius: 9999px; font-size: 10px; margin-left: 4px;">DE GARDE</span>` 
                  : ''}
              </p>
            </div>
          `
        });

        // Événements pour le marqueur
        marker.addListener('click', () => {
          if (onMarkerClick) {
            onMarkerClick(pharmacy.id);
          }
        });

        marker.addListener('mouseover', () => {
          infoWindow.open(mapInstanceRef.current, marker);
        });

        marker.addListener('mouseout', () => {
          infoWindow.close();
        });

        markersRef.current.push(marker);
      });
    };

    // Charger l'API Google Maps
    if (!window.google) {
      // Utilisation d'une fonction globale pour le callback
      window.initMap = initializeMap;

      // Création du script pour charger l'API Google Maps
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&callback=initMap`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);

      return () => {
        // Nettoyage
        document.head.removeChild(script);
        delete window.initMap;
      };
    } else {
      // Si Google Maps est déjà chargé
      initializeMap();
    }
  }, [pharmacies, onMarkerClick]);

  return (
    <div ref={mapRef} className="w-full h-full rounded-lg shadow-lg" />
  );
};

export default GoogleMap;
