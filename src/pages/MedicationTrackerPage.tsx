
import React, { useState } from 'react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import MedicationSchedule from '@/components/medication/MedicationSchedule';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Pill, 
  List, 
  Settings, 
  Plus, 
  Bell, 
  Star, 
  MessageSquare, 
  AlertTriangle 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface MedicationReview {
  id: string;
  medicationName: string;
  rating: number;
  comment: string;
  date: string;
  userId: string;
  userName: string;
}

const initialReviews: MedicationReview[] = [
  {
    id: '1',
    medicationName: 'Paracétamol',
    rating: 4,
    comment: 'Très efficace pour les maux de tête légers à modérés. Agit rapidement.',
    date: '2024-04-15',
    userId: 'user1',
    userName: 'Michel D.'
  },
  {
    id: '2',
    medicationName: 'Vitamine C',
    rating: 5,
    comment: 'Excellent complément pour renforcer mon système immunitaire.',
    date: '2024-03-20',
    userId: 'user1',
    userName: 'Michel D.'
  }
];

interface Medication {
  id: string;
  name: string;
  dosage: string;
  schedule: string;
  image?: string;
}

const medications: Medication[] = [
  {
    id: '1',
    name: 'Paracétamol',
    dosage: '500mg - 1 comprimé',
    schedule: '3 fois par jour',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Vitamine C',
    dosage: '1000mg - 1 comprimé',
    schedule: '1 fois par jour',
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Amoxicilline',
    dosage: '500mg - 1 gélule',
    schedule: '2 fois par jour',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=300&auto=format&fit=crop'
  }
];

// Composant pour le suivi des médicaments
const MedicationTrackerPage = () => {
  const [activeTab, setActiveTab] = useState("schedule");
  const { toast } = useToast();
  const navigate = useNavigate();
  const [reviews, setReviews] = useLocalStorage<MedicationReview[]>('medication-reviews', initialReviews);
  
  const [isAddReviewOpen, setIsAddReviewOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    medicationName: '',
    rating: 0,
    comment: ''
  });
  
  const handleNotificationsEnabled = () => {
    toast({
      title: "Notifications activées",
      description: "Vous recevrez des rappels pour vos prises de médicaments",
    });
    navigate('/notifications');
  };

  const handleAddReview = () => {
    if (!newReview.medicationName || newReview.rating === 0) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive"
      });
      return;
    }
    
    const review: MedicationReview = {
      id: Date.now().toString(),
      medicationName: newReview.medicationName,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      userId: 'user1',
      userName: 'Michel D.'
    };
    
    setReviews([...reviews, review]);
    setIsAddReviewOpen(false);
    setNewReview({
      medicationName: '',
      rating: 0,
      comment: ''
    });
    
    toast({
      title: "Avis ajouté",
      description: "Votre avis a été ajouté avec succès",
    });
  };

  return (
    <div className="h-screen flex flex-col">
      <HeaderBar 
        showBackButton
        title="Suivi des Médicaments"
        className="fixed top-0 left-0 right-0 z-30"
      >
        <Button 
          variant="outline" 
          size="icon"
          className="h-9 w-9"
          onClick={handleNotificationsEnabled}
        >
          <Bell size={18} />
        </Button>
      </HeaderBar>
      
      <div className="flex-1 px-4 pt-16 pb-20 overflow-auto">
        <Tabs defaultValue="schedule" value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="schedule" className="flex flex-col gap-1 py-2">
                <Pill size={16} />
                <span className="text-xs">Calendrier</span>
              </TabsTrigger>
              <TabsTrigger value="medications" className="flex flex-col gap-1 py-2">
                <List size={16} />
                <span className="text-xs">Médicaments</span>
              </TabsTrigger>
              <TabsTrigger value="reviews" className="flex flex-col gap-1 py-2">
                <Star size={16} />
                <span className="text-xs">Avis</span>
              </TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="schedule" className="mt-0 pt-2">
            <MedicationSchedule />
          </TabsContent>
          
          <TabsContent value="medications" className="mt-0">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium">Mes médicaments</h2>
              <Button size="sm" className="bg-medifinder-primary hover:bg-medifinder-dark">
                <Plus size={16} className="mr-1" /> Ajouter
              </Button>
            </div>
            
            <div className="space-y-3 pb-16">
              {medications.map((med, index) => (
                <Card key={index} className="bg-white overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex">
                      <div className="w-24 h-24 flex-shrink-0">
                        <img 
                          src={med.image || `https://via.placeholder.com/100?text=${med.name}`}
                          alt={med.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3 flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium">{med.name}</h3>
                          <div className="flex">
                            {[...Array(4)].map((_, i) => (
                              <div 
                                key={i}
                                className={`h-2 w-2 rounded-full mx-0.5 ${
                                  index === 0 && i < 3 ? 'bg-medifinder-primary' : 
                                  index === 1 && i < 2 ? 'bg-medifinder-primary' : 
                                  index === 2 && i < 4 ? 'bg-medifinder-primary' : 'bg-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        
                        <p className="text-xs text-gray-500 mt-1">{med.dosage}</p>
                        <p className="text-xs text-gray-500">{med.schedule}</p>
                        
                        <div className="mt-2">
                          <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
                            <span>
                              Stock: 
                              {index === 0 ? ' 12 comprimés' : 
                               index === 1 ? ' 8 comprimés' : ' 5 gélules'}
                            </span>
                            <span>
                              {index === 0 ? '60%' : 
                               index === 1 ? '40%' : '25%'}
                            </span>
                          </div>
                          <Progress 
                            value={index === 0 ? 60 : index === 1 ? 40 : 25}
                            className="h-1.5"
                          />
                          
                          {index === 2 && (
                            <div className="flex items-center mt-2 text-amber-500 text-xs">
                              <AlertTriangle size={12} className="mr-1" /> Stock bas - Commander
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-0">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium">Mes avis</h2>
              <Button 
                size="sm" 
                className="bg-medifinder-primary hover:bg-medifinder-dark"
                onClick={() => setIsAddReviewOpen(true)}
              >
                <Plus size={16} className="mr-1" /> Ajouter
              </Button>
            </div>
            
            <div className="space-y-4 pb-16">
              {reviews.length > 0 ? reviews.map((review) => (
                <Card key={review.id} className="overflow-hidden">
                  <CardContent className="p-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium">{review.medicationName}</h3>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mt-2">{review.comment}</p>
                    
                    <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
                      <span>{review.date}</span>
                      <div className="flex items-center">
                        <MessageSquare size={12} className="mr-1" /> Modifier
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Star className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="font-medium mb-1">Aucun avis</h3>
                  <p className="text-gray-500 text-sm max-w-xs mb-4">
                    Partagez votre expérience sur les médicaments que vous avez utilisés.
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsAddReviewOpen(true)}
                  >
                    Ajouter un avis
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      <Dialog open={isAddReviewOpen} onOpenChange={setIsAddReviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajouter un avis</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="medication-name">Nom du médicament</Label>
              <Input 
                id="medication-name" 
                value={newReview.medicationName}
                onChange={(e) => setNewReview({ ...newReview, medicationName: e.target.value })}
                placeholder="ex: Paracétamol"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Note</Label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    className="text-2xl focus:outline-none"
                    onClick={() => setNewReview({ ...newReview, rating })}
                  >
                    <Star
                      size={28}
                      className={rating <= newReview.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                    />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="comment">Commentaire</Label>
              <Textarea 
                id="comment" 
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Partagez votre expérience avec ce médicament..."
                rows={4}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddReviewOpen(false)}
            >
              Annuler
            </Button>
            <Button 
              className="bg-medifinder-primary hover:bg-medifinder-dark"
              onClick={handleAddReview}
            >
              Publier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <NavBar />
    </div>
  );
};

export default MedicationTrackerPage;
