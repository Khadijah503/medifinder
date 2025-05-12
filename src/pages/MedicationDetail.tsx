
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  ShoppingCart, 
  MapPin, 
  Check, 
  Clock, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp,
  Heart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// Données de démonstration
const medicationsData = {
  '1': {
    id: '1',
    name: 'Paracétamol 500mg',
    generic: 'Acétaminophène',
    description: 'Soulagement de la fièvre et des douleurs légères à modérées',
    fullDescription: 'Le paracétamol est un analgésique (antidouleur) et un antipyrétique (qui réduit la fièvre). Il est utilisé pour traiter de nombreuses affections telles que les maux de tête, les douleurs musculaires, l\'arthrite, les maux de dos, les maux de dents, le rhume et la fièvre.',
    price: 1200,
    currency: 'FCFA',
    availability: 20,
    image: null,
    dosage: '1-2 comprimés toutes les 4-6 heures selon besoin',
    precautions: 'Ne pas dépasser 4g par jour. Éviter l\'alcool pendant le traitement.',
    sideEffects: 'Rarement: réactions allergiques, troubles hépatiques en cas de surdosage.',
    nearestPharmacy: {
      name: 'Pharmacie Centrale',
      distance: 0.8,
      address: '123 Avenue de la République, Dakar'
    }
  },
  '2': {
    id: '2',
    name: 'Ibuprofène 400mg',
    generic: 'Ibuprofène',
    description: 'Anti-inflammatoire pour les douleurs et l\'inflammation',
    fullDescription: 'L\'ibuprofène appartient au groupe des anti-inflammatoires non stéroïdiens (AINS). Il agit en inhibant la production de prostaglandines, substances impliquées dans l\'inflammation, la douleur et la fièvre.',
    price: 1800,
    currency: 'FCFA',
    availability: 3,
    image: null,
    dosage: '1 comprimé 3 fois par jour, à prendre avec de la nourriture',
    precautions: 'Déconseillé en cas de grossesse, d\'asthme, d\'ulcère gastrique ou de problèmes rénaux',
    sideEffects: 'Troubles digestifs, vertiges, réactions allergiques cutanées',
    nearestPharmacy: {
      name: 'Pharmacie Saint-Louis',
      distance: 1.2,
      address: '45 Rue des Palmiers, Dakar'
    }
  },
  '3': {
    id: '3',
    name: 'Amoxicilline 500mg',
    generic: 'Amoxicilline',
    description: 'Antibiotique à large spectre pour les infections bactériennes',
    fullDescription: 'L\'amoxicilline est un antibiotique de la famille des pénicillines, utilisé pour traiter diverses infections bactériennes comme les infections ORL, respiratoires, urinaires ou cutanées.',
    price: 3500,
    currency: 'FCFA',
    availability: 0,
    image: null,
    dosage: '1 comprimé 3 fois par jour pendant 7-10 jours',
    precautions: 'Informer votre médecin de toute allergie aux pénicillines. Prendre la totalité du traitement prescrit.',
    sideEffects: 'Diarrhée, nausées, réactions allergiques, candidose',
    nearestPharmacy: {
      name: 'Pharmacie du Port',
      distance: 2.5,
      address: '78 Boulevard Maritime, Dakar'
    }
  }
};

const MedicationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [expandedSection, setExpandedSection] = useState<string | null>('description');
  const [quantity, setQuantity] = useState(1);

  // Vérifier si l'ID du médicament est valide
  if (!id || !medicationsData[id as keyof typeof medicationsData]) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h2 className="text-xl font-semibold mb-2">Médicament non trouvé</h2>
        <p className="text-gray-600 mb-4">Ce médicament n'existe pas dans notre base de données.</p>
        <button 
          onClick={() => navigate('/')} 
          className="medifinder-button bg-medifinder-primary text-white"
        >
          Retourner à l'accueil
        </button>
      </div>
    );
  }

  const medication = medicationsData[id as keyof typeof medicationsData];

  const handleAddToCart = () => {
    toast({
      title: "Ajouté au panier",
      description: `${quantity} ${quantity > 1 ? 'unités' : 'unité'} de ${medication.name} ${quantity > 1 ? 'ont été ajoutées' : 'a été ajouté'} au panier`,
    });
  };

  const toggleSection = (section: string) => {
    if (expandedSection === section) {
      setExpandedSection(null);
    } else {
      setExpandedSection(section);
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-1">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <h1 className="text-lg font-medium">Détails du médicament</h1>
          <button className="p-1">
            <Heart className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 pb-6">
        {/* Medication basic info */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex gap-4">
            <div className="w-24 h-24 bg-gray-100 flex items-center justify-center rounded-lg">
              {medication.image ? (
                <img src={medication.image} alt={medication.name} className="object-contain h-full" />
              ) : (
                <div className="text-gray-400 text-xl font-semibold">Rx</div>
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{medication.name}</h2>
              <p className="text-gray-500 text-sm">{medication.generic}</p>
              
              <div className="flex items-center mt-2">
                <span className="font-semibold text-lg text-medifinder-primary">
                  {medication.price.toLocaleString()} {medication.currency}
                </span>
                {medication.availability > 0 && (
                  <span className="ml-auto text-sm text-green-600 flex items-center">
                    <Check className="h-4 w-4 mr-1" />
                    En stock
                  </span>
                )}
                {medication.availability === 0 && (
                  <span className="ml-auto text-sm text-red-600 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    Rupture de stock
                  </span>
                )}
              </div>
            </div>
          </div>

          {medication.nearestPharmacy && (
            <div className="mt-3 pt-2 border-t border-gray-100 flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-1 text-medifinder-primary" />
              <span>Disponible à <span className="font-medium">{medication.nearestPharmacy.name}</span> ({medication.nearestPharmacy.distance} km)</span>
            </div>
          )}
        </div>
        
        {/* Expandable sections */}
        <div className="px-4">
          {/* Description */}
          <div className="border-b border-gray-100 py-3">
            <button 
              className="w-full flex justify-between items-center"
              onClick={() => toggleSection('description')}
            >
              <h3 className="text-lg font-medium">Description</h3>
              {expandedSection === 'description' ? (
                <ChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>
            {expandedSection === 'description' && (
              <div className="mt-2 text-gray-700">
                <p>{medication.fullDescription}</p>
              </div>
            )}
          </div>
          
          {/* Dosage */}
          <div className="border-b border-gray-100 py-3">
            <button 
              className="w-full flex justify-between items-center"
              onClick={() => toggleSection('dosage')}
            >
              <h3 className="text-lg font-medium">Posologie</h3>
              {expandedSection === 'dosage' ? (
                <ChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>
            {expandedSection === 'dosage' && (
              <div className="mt-2 text-gray-700">
                <p>{medication.dosage}</p>
              </div>
            )}
          </div>
          
          {/* Precautions */}
          <div className="border-b border-gray-100 py-3">
            <button 
              className="w-full flex justify-between items-center"
              onClick={() => toggleSection('precautions')}
            >
              <h3 className="text-lg font-medium">Précautions</h3>
              {expandedSection === 'precautions' ? (
                <ChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>
            {expandedSection === 'precautions' && (
              <div className="mt-2 text-gray-700">
                <p>{medication.precautions}</p>
              </div>
            )}
          </div>
          
          {/* Side Effects */}
          <div className="py-3">
            <button 
              className="w-full flex justify-between items-center"
              onClick={() => toggleSection('sideEffects')}
            >
              <h3 className="text-lg font-medium">Effets secondaires</h3>
              {expandedSection === 'sideEffects' ? (
                <ChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>
            {expandedSection === 'sideEffects' && (
              <div className="mt-2 text-gray-700">
                <p>{medication.sideEffects}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom action panel */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 flex items-center">
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden mr-3">
          <button 
            onClick={() => setQuantity(q => Math.max(1, q - 1))}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
            disabled={quantity <= 1}
          >
            -
          </button>
          <span className="px-4 py-2">{quantity}</span>
          <button 
            onClick={() => setQuantity(q => Math.min(99, q + 1))}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
          >
            +
          </button>
        </div>
        
        <button 
          onClick={handleAddToCart}
          disabled={medication.availability === 0}
          className={cn(
            "medifinder-button flex-1 flex items-center justify-center",
            medication.availability > 0
              ? "bg-medifinder-primary text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          )}
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          <span>Ajouter au panier</span>
        </button>
      </div>
    </div>
  );
};

export default MedicationDetail;
