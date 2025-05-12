
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Share2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from '@/hooks/use-toast';

interface Medicine {
  id: number;
  name: string;
  description: string;
  dosage: string;
  composition: string;
  sideEffects: string;
  indications?: string;
  price: string;
  image: string;
  requiresPrescription: boolean;
}

interface MedicineDetailProps {
  medicine: Medicine;
}

const MedicineDetail: React.FC<MedicineDetailProps> = ({ medicine }) => {
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  
  const handleAddToCart = () => {
    toast({
      title: "Ajouté au panier",
      description: `${medicine.name} a été ajouté à votre panier.`,
    });
  };
  
  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    
    toast({
      title: isFavorite ? "Retiré des favoris" : "Ajouté aux favoris",
      description: `${medicine.name} a été ${isFavorite ? 'retiré de' : 'ajouté à'} votre liste de favoris.`,
    });
  };
  
  const handleShareMedicine = () => {
    toast({
      title: "Partage",
      description: "Option de partage en cours de développement.",
    });
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md">
      {/* Medicine image section */}
      <div className="relative bg-medifinder-light p-6 flex justify-center">
        {medicine.image ? (
          <img 
            src={medicine.image} 
            alt={medicine.name} 
            className="h-48 object-contain rounded-lg"
          />
        ) : (
          <div className="h-48 w-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
            Image non disponible
          </div>
        )}
        
        <div className="absolute top-4 right-4 flex space-x-2">
          <button 
            onClick={handleToggleFavorite}
            className={`p-2 rounded-full ${isFavorite ? 'bg-red-100 text-red-500' : 'bg-white text-gray-400'} shadow`}
          >
            <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
          
          <button 
            onClick={handleShareMedicine}
            className="p-2 rounded-full bg-white text-gray-600 shadow"
          >
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Medicine basic information */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-1">
          <h1 className="text-xl font-bold">{medicine.name}</h1>
          {medicine.requiresPrescription ? (
            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Ordonnance requise</Badge>
          ) : (
            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Sans ordonnance</Badge>
          )}
        </div>
        
        <div className="text-gray-500 text-sm mb-3">{medicine.dosage}</div>
        
        <div className="flex justify-between items-center mb-4">
          <div className="text-xl font-bold text-medifinder-primary">{medicine.price}</div>
          
          <div className="flex items-center">
            <button 
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <ChevronLeft size={16} />
            </button>
            <span className="mx-4 w-6 text-center">{quantity}</span>
            <button 
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
              onClick={() => setQuantity(quantity + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        
        <div className="flex space-x-3 my-4">
          <Button 
            className="flex-1 bg-medifinder-primary hover:bg-medifinder-dark"
            onClick={handleAddToCart}
          >
            Ajouter au panier
          </Button>
          
          <Button 
            variant="outline"
            className="flex-1 border-medifinder-primary text-medifinder-primary hover:bg-medifinder-light hover:text-medifinder-primary"
          >
            Trouver en pharmacie
          </Button>
        </div>
        
        {/* Detailed information tabs */}
        <Tabs defaultValue="description" className="mt-6">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="composition">Composition</TabsTrigger>
            <TabsTrigger value="sideEffects">Effets secondaires</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="text-sm text-gray-700">
            <h3 className="font-medium text-medifinder-dark mb-2">À propos de ce médicament</h3>
            <p>{medicine.description}</p>
            
            {medicine.indications && (
              <div className="mt-4">
                <h3 className="font-medium text-medifinder-dark mb-2">Indications</h3>
                <p>{medicine.indications}</p>
              </div>
            )}
            
            <div className="mt-4 bg-medifinder-light rounded-lg p-4 flex items-start">
              <Info size={16} className="text-medifinder-primary mr-2 mt-0.5" />
              <p className="text-xs">
                Les informations fournies sont à titre indicatif. Consultez toujours un professionnel 
                de santé avant de prendre ce médicament.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="composition" className="text-sm text-gray-700">
            <h3 className="font-medium text-medifinder-dark mb-2">Composition détaillée</h3>
            <p>{medicine.composition}</p>
          </TabsContent>
          
          <TabsContent value="sideEffects" className="text-sm text-gray-700">
            <h3 className="font-medium text-medifinder-dark mb-2">Effets secondaires potentiels</h3>
            <p>{medicine.sideEffects}</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MedicineDetail;
