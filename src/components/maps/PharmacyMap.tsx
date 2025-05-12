import React, { useState, useEffect } from 'react';
import GoogleStyleMap from './GoogleStyleMap';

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

interface PharmacyMapProps {
    pharmacies?: Pharmacy[];
    selectedPharmacyId?: string | null;
    onPharmacySelect?: (id: string) => void;
    initialCenter?: { lat: number; lng: number } | null;
}

const PharmacyMap: React.FC<PharmacyMapProps> = ({
                                                     pharmacies = [],
                                                     selectedPharmacyId = null,
                                                     onPharmacySelect = () => {},
                                                     initialCenter = null
                                                 }) => {
    const [mapHeight, setMapHeight] = useState("264px");

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setMapHeight("250px");
            } else if (window.innerWidth < 1024) {
                setMapHeight("350px"); // Augmenté pour mieux voir
            } else {
                setMapHeight("500px"); // Plus grand pour les grands écrans
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="w-full rounded-lg overflow-hidden shadow-md border border-gray-200">
            <GoogleStyleMap
                pharmacies={pharmacies}
                selectedPharmacyId={selectedPharmacyId}
                onPharmacySelect={onPharmacySelect}
                height={mapHeight}
                initialCenter={initialCenter}
            />
        </div>
    );
};

export default PharmacyMap;