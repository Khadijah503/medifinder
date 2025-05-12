
import React, { useState } from 'react';
import HeaderBar from '@/components/HeaderBar';
import { Download, Share2, Eye, Search, Plus, Filter } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale/fr';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';

const PrescriptionsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'doctor' | 'status'>('date');
  
  // Dummy data for prescriptions with more details
  const prescriptions = [
    {
      id: '1',
      date: new Date('2024-05-15'),
      doctorName: 'Dr. Laurent Martin',
      specialty: 'Médecin Généraliste',
      status: 'Valide',
      expiryDate: new Date('2024-08-15'),
      medications: ['Paracetamol 500mg', 'Amoxicilline 250mg'],
      notes: 'Prendre après les repas, deux fois par jour'
    },
    {
      id: '2',
      date: new Date('2024-04-03'),
      doctorName: 'Dr. Sophie Dubois',
      specialty: 'Cardiologue',
      status: 'Expiré',
      expiryDate: new Date('2024-05-03'),
      medications: ['Ibuprofène 200mg', 'Vitamine D'],
      notes: 'Une fois par jour pendant 2 semaines'
    },
    {
      id: '3',
      date: new Date('2024-02-20'),
      doctorName: 'Dr. Laurent Martin',
      specialty: 'Médecin Généraliste',
      status: 'Expiré',
      expiryDate: new Date('2024-04-20'),
      medications: ['Sertraline 50mg', 'Omeprazole 20mg'],
      notes: 'Continuer le traitement pendant au moins 1 mois'
    },
  ];

  // Filter prescriptions based on search query
  const filteredPrescriptions = prescriptions
    .filter(
      (prescription) =>
        prescription.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prescription.medications.some(med => med.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'date') {
        return b.date.getTime() - a.date.getTime();
      } else if (sortBy === 'doctor') {
        return a.doctorName.localeCompare(b.doctorName);
      } else {
        // Sort by status - valid ones first
        return a.status === 'Valide' ? -1 : 1;
      }
    });

  const handleScanPrescription = () => {
    navigate('/scan');
  };

  const handleSortChange = (type: 'date' | 'doctor' | 'status') => {
    setSortBy(type);
  };

  const isExpiringSoon = (date: Date) => {
    const today = new Date();
    const daysUntilExpiry = Math.floor((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry > 0 && daysUntilExpiry <= 14;
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <HeaderBar showBackButton title="Mes Ordonnances" />
      
      <div className="px-4 py-3 flex-1 overflow-y-auto">
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Rechercher une ordonnance..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full bg-white"
            />
          </div>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center">
            <h2 className="font-semibold text-lg">Ordonnances récentes</h2>
            <Badge className="ml-2 bg-medifinder-primary">{prescriptions.length}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <div className="dropdown relative">
              <button className="flex items-center gap-1 text-medifinder-primary text-sm">
                <Filter size={14} />
                Trier
              </button>
              <div className="dropdown-menu hidden absolute right-0 mt-1 bg-white shadow-md rounded-md p-2 z-10 w-48">
                <button 
                  onClick={() => handleSortChange('date')} 
                  className={`w-full text-left px-2 py-1 text-sm rounded-sm ${sortBy === 'date' ? 'bg-medifinder-secondary text-medifinder-primary' : 'hover:bg-gray-50'}`}
                >
                  Par date
                </button>
                <button 
                  onClick={() => handleSortChange('doctor')} 
                  className={`w-full text-left px-2 py-1 text-sm rounded-sm ${sortBy === 'doctor' ? 'bg-medifinder-secondary text-medifinder-primary' : 'hover:bg-gray-50'}`}
                >
                  Par médecin
                </button>
                <button 
                  onClick={() => handleSortChange('status')} 
                  className={`w-full text-left px-2 py-1 text-sm rounded-sm ${sortBy === 'status' ? 'bg-medifinder-secondary text-medifinder-primary' : 'hover:bg-gray-50'}`}
                >
                  Par statut
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          {filteredPrescriptions.length > 0 ? (
            filteredPrescriptions.map((prescription) => (
              <div 
                key={prescription.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-medium">{prescription.doctorName}</h3>
                    <p className="text-xs text-gray-500">{prescription.specialty}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {format(prescription.date, "d MMMM yyyy", { locale: fr })}
                    </p>
                  </div>
                  <Badge className={`${
                    prescription.status === 'Valide' 
                      ? 'bg-green-100 text-green-700 hover:bg-green-100' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                  }`}>
                    {prescription.status}
                  </Badge>
                </div>
                
                <div className="mb-3 bg-gray-50 p-3 rounded-lg">
                  <h4 className="text-sm font-medium mb-1">Médicaments:</h4>
                  <ul className="text-sm text-gray-600">
                    {prescription.medications.map((med, index) => (
                      <li key={index} className="py-1 border-b border-gray-100 last:border-0">
                        • {med}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-gray-500 mt-2 italic">{prescription.notes}</p>
                </div>
                
                <div className="flex justify-between text-xs text-gray-500 mb-3">
                  <span className={`${
                    isExpiringSoon(prescription.expiryDate) ? 'text-amber-600 font-medium' : 
                    (new Date() > prescription.expiryDate ? 'text-red-500' : '')
                  }`}>
                    Expire le: {format(prescription.expiryDate, "d MMMM yyyy", { locale: fr })}
                    {isExpiringSoon(prescription.expiryDate) && 
                      <span className="ml-2 inline-block px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xxs">
                        Expiration proche
                      </span>
                    }
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1 text-xs">
                    <Eye size={14} className="mr-1" />
                    Voir
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-xs">
                    <Download size={14} className="mr-1" />
                    Télécharger
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-xs">
                    <Share2 size={14} className="mr-1" />
                    Partager
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500">Aucune ordonnance trouvée</p>
            </div>
          )}
        </div>
        
        <div className="mt-6 flex justify-center sticky bottom-4">
          <Button 
            onClick={handleScanPrescription}
            className="bg-medifinder-primary hover:bg-medifinder-accent text-white px-6 py-6 rounded-lg flex items-center shadow-lg"
          >
            <Plus size={18} className="mr-2" />
            Scanner une nouvelle ordonnance
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionsPage;
