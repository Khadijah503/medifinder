
import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, MapPin } from 'lucide-react';
import MedicineCard from './MedicineCard';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from "@/components/ui/scroll-area";

// Mock data for medicines with better images
const mockMedicines = [
  {
    id: 1,
    name: 'Paracétamol',
    description: 'Antidouleur et antipyrétique qui soulage la douleur et réduit la fièvre.',
    dosage: '500 mg - Boite de 16 comprimés',
    price: '3,95 €',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=200&auto=format&fit=crop',
    requiresPrescription: false,
    distance: '350m',
    category: 'Douleur'
  },
  {
    id: 2,
    name: 'Amoxicilline',
    description: 'Antibiotique de la famille des pénicillines utilisé pour traiter diverses infections bactériennes.',
    dosage: '1000 mg - Boite de 14 comprimés',
    price: '8,50 €',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=200&auto=format&fit=crop',
    requiresPrescription: true,
    distance: '650m',
    category: 'Antibiotique'
  },
  {
    id: 3,
    name: 'Ibuprofène',
    description: 'Anti-inflammatoire non stéroïdien (AINS) qui réduit les hormones causant douleur et inflammation.',
    dosage: '400 mg - Boite de 20 comprimés',
    price: '4,35 €',
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=200&auto=format&fit=crop',
    requiresPrescription: false,
    distance: '1.2km',
    category: 'Douleur'
  },
  {
    id: 4,
    name: 'Ventoline',
    description: 'Bronchodilatateur utilisé pour soulager les symptômes d"asthme et de BPCO.',
    dosage: '100 µg/dose - 1 inhalateur',
    price: '5,65 €',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=200&auto=format&fit=crop',
    requiresPrescription: true,
    distance: '900m',
    category: 'Allergies'
  },
  {
    id: 5,
    name: 'Magnésium',
    description: 'Complément alimentaire pour combler les carences en magnésium.',
    dosage: '300 mg - Boite de 30 comprimés',
    price: '7,25 €',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=200&auto=format&fit=crop',
    requiresPrescription: false,
    distance: '1.5km',
    category: 'Complément'
  },
  {
    id: 6,
    name: 'Antihypertenseur',
    description: 'Médicament pour réguler la tension artérielle.',
    dosage: '10 mg - Boite de 28 comprimés',
    price: '12,40 €',
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55112?q=80&w=200&auto=format&fit=crop',
    requiresPrescription: true,
    distance: '800m',
    category: 'Cardiologie'
  },
  {
    id: 7,
    name: 'Probiotiques',
    description: 'Complément alimentaire pour améliorer la santé digestive.',
    dosage: '5 milliards UFC - 30 gélules',
    price: '9,90 €',
    image: 'https://images.unsplash.com/photo-1550572017-9e5a5fe43c69?q=80&w=200&auto=format&fit=crop',
    requiresPrescription: false,
    distance: '650m',
    category: 'Digestion'
  }
];

const filterCategories = [
  'Tous', 'Douleur', 'Antibiotique', 'Allergies', 'Digestion', 'Complément', 'Cardiologie'
];

const MedicineSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [filteredMedicines, setFilteredMedicines] = useState(mockMedicines);
  
  // Apply filters whenever searchTerm or activeFilter changes
  useEffect(() => {
    let results = mockMedicines;
    
    // Apply search filter
    if (searchTerm) {
      results = results.filter(medicine => 
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply category filter
    if (activeFilter !== 'Tous') {
      results = results.filter(medicine => medicine.category === activeFilter);
    }
    
    setFilteredMedicines(results);
  }, [searchTerm, activeFilter]);
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  
  return (
    <div className="flex flex-col max-h-[calc(100vh-8rem)]">
      <div className="relative mb-4 flex-shrink-0">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Rechercher un médicament..."
          className="pl-10 pr-10 py-6 rounded-xl border-gray-200"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        {searchTerm && (
          <button 
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            onClick={() => setSearchTerm('')}
          >
            ×
          </button>
        )}
      </div>
      
      {/* Filter categories - with ScrollArea for horizontal scrolling */}
      <div className="mb-4 flex-shrink-0 w-full">
        <ScrollArea orientation="horizontal" className="w-full">
          <div className="flex pb-2 gap-2 min-w-max">
            {filterCategories.map(category => (
              <Badge 
                key={category}
                variant={activeFilter === category ? "default" : "outline"}
                className={`py-2 px-4 cursor-pointer whitespace-nowrap ${
                  activeFilter === category 
                    ? 'bg-medifinder-primary hover:bg-medifinder-dark' 
                    : 'text-gray-600 hover:text-medifinder-primary'
                }`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </Badge>
            ))}
            <Button variant="outline" size="icon" className="h-9 w-9 flex-shrink-0">
              <Filter size={16} />
            </Button>
          </div>
        </ScrollArea>
      </div>
      
      {/* Search results - with ScrollArea for vertical scrolling */}
      <div className="flex-1 overflow-hidden">
        <div className="flex justify-between items-center mb-4 px-1">
          <h2 className="text-lg font-semibold text-medifinder-dark">
            {searchTerm 
              ? `Résultats pour "${searchTerm}"`
              : activeFilter !== 'Tous' 
                ? `Catégorie: ${activeFilter}`
                : 'Tous les médicaments'
            }
          </h2>
          <Badge variant="outline" className="text-gray-600">
            {filteredMedicines.length} trouvés
          </Badge>
        </div>
        
        <ScrollArea className="h-[calc(100vh-16rem)]">
          {filteredMedicines.length === 0 ? (
            <div className="bg-gray-50 rounded-xl p-8 flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-3">
                <Search size={24} className="text-gray-400" />
              </div>
              <p className="text-gray-500">Aucun médicament ne correspond à votre recherche.</p>
              <p className="text-gray-500 text-sm mt-1">Essayez avec d'autres termes ou consultez nos suggestions populaires.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-2">
              {filteredMedicines.map(medicine => (
                <div key={medicine.id} className="relative">
                  <MedicineCard medicine={medicine} />
                  {medicine.distance && (
                    <Badge className="absolute top-3 right-3 bg-white text-medifinder-primary border border-medifinder-light flex items-center gap-1">
                      <MapPin size={12} /> {medicine.distance}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
};

export default MedicineSearch;
