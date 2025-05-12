
import React, { useState, useEffect, useCallback } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Check, AlertTriangle, PlusCircle, Calendar as CalendarIcon, Pencil, Trash } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { addDays, format, isToday, isTomorrow, isYesterday, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useToast } from '@/hooks/use-toast';

interface MedicationDose {
  id: string;
  time: string;
  status: 'pending' | 'completed' | 'missed';
}

interface MedicationSchedule {
  id: string;
  medicationName: string;
  dosage: string;
  doses: MedicationDose[];
  date: string; // Format ISO pour assurer la compatibilité avec le stockage
  frequency: 'daily' | 'weekly' | 'specific-days';
  specificDays?: number[];
  notes?: string;
  color: string;
}

// Données initiales pour démo
const initialSchedules: MedicationSchedule[] = [
  {
    id: '1',
    medicationName: 'Paracétamol',
    dosage: '1 comprimé (500mg)',
    doses: [
      { id: '1-1', time: '08:00', status: 'completed' },
      { id: '1-2', time: '14:00', status: 'completed' },
      { id: '1-3', time: '20:00', status: 'pending' }
    ],
    date: new Date().toISOString(),
    frequency: 'daily',
    color: '#4CD9AD'
  },
  {
    id: '2',
    medicationName: 'Vitamine C',
    dosage: '1 comprimé (1000mg)',
    doses: [
      { id: '2-1', time: '09:00', status: 'completed' }
    ],
    date: new Date().toISOString(),
    frequency: 'daily',
    color: '#3498DB'
  },
  {
    id: '3',
    medicationName: 'Amoxicilline',
    dosage: '1 gélule (500mg)',
    doses: [
      { id: '3-1', time: '10:00', status: 'pending' },
      { id: '3-2', time: '22:00', status: 'pending' }
    ],
    date: new Date().toISOString(),
    frequency: 'daily',
    color: '#F39C12'
  }
];

const colors = [
  '#4CD9AD', '#3498DB', '#F39C12', '#9B59B6', '#E74C3C', '#06603a', '#1c7b4c'
];

const OptimizedMedicationTracker = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [schedules, setSchedules] = useLocalStorage<MedicationSchedule[]>('medication-schedules', initialSchedules);
  const [isNewMedicationOpen, setIsNewMedicationOpen] = useState(false);
  const [isEditMedicationOpen, setIsEditMedicationOpen] = useState(false);
  const [currentMedication, setCurrentMedication] = useState<MedicationSchedule | null>(null);
  const [newDoseTime, setNewDoseTime] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const [newMedication, setNewMedication] = useState({
    medicationName: '',
    dosage: '',
    frequency: 'daily',
    time: '',
    color: colors[0],
    notes: ''
  });

  // Simule un chargement rapide pour éviter les flashes de contenu
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  // Cette fonction retourne les jours avec des médicaments prévus
  const getMedicationDaysForHighlight = useCallback(() => {
    // Convertir les dates string en objets Date pour le calendrier
    return schedules
      .filter(schedule => schedule.frequency !== 'daily')
      .map(schedule => new Date(schedule.date));
  }, [schedules]);

  // Filtrer les médicaments pour la date sélectionnée de manière optimisée
  const filteredSchedules = schedules.filter(schedule => 
    schedule.frequency === 'daily' || isSameDay(new Date(schedule.date), date)
  );
  
  const handleDoseStatus = useCallback((scheduleId: string, doseId: string, newStatus: MedicationDose['status']) => {
    setSchedules(prev => 
      prev.map(schedule => 
        schedule.id === scheduleId 
          ? {
              ...schedule,
              doses: schedule.doses.map(dose => 
                dose.id === doseId 
                  ? { ...dose, status: newStatus } 
                  : dose
              )
            }
          : schedule
      )
    );

    toast({
      title: "Statut modifié",
      description: newStatus === 'completed' ? "Médicament marqué comme pris" : "Statut modifié avec succès",
    });
  }, [setSchedules, toast]);
  
  const handleAddMedication = () => {
    // Valider le formulaire
    if (!newMedication.medicationName || !newMedication.dosage || !newMedication.time) {
      toast({
        title: "Information manquante",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive"
      });
      return;
    }
    
    const newSchedule: MedicationSchedule = {
      id: `med_${Date.now()}`,
      medicationName: newMedication.medicationName,
      dosage: newMedication.dosage,
      doses: [{
        id: `dose_${Date.now()}`,
        time: newMedication.time,
        status: 'pending'
      }],
      date: date.toISOString(), // Stocker comme string pour compatibilité
      frequency: newMedication.frequency as any,
      color: newMedication.color,
      notes: newMedication.notes
    };
    
    setSchedules(prev => [...prev, newSchedule]);
    setIsNewMedicationOpen(false);
    setNewMedication({
      medicationName: '',
      dosage: '',
      frequency: 'daily',
      time: '',
      color: colors[0],
      notes: ''
    });

    toast({
      title: "Médicament ajouté",
      description: `${newSchedule.medicationName} a été ajouté à votre calendrier`,
    });
  };

  const handleEditMedication = () => {
    if (!currentMedication) return;

    setSchedules(prev => 
      prev.map(schedule => 
        schedule.id === currentMedication.id ? currentMedication : schedule
      )
    );
    
    setIsEditMedicationOpen(false);
    setCurrentMedication(null);

    toast({
      title: "Médicament modifié",
      description: "Les modifications ont été enregistrées",
    });
  };

  const handleDeleteMedication = useCallback((id: string) => {
    setSchedules(prev => prev.filter(schedule => schedule.id !== id));

    toast({
      title: "Médicament supprimé",
      description: "Le médicament a été supprimé de votre calendrier",
      variant: "destructive"
    });
  }, [setSchedules, toast]);

  const handleAddDose = () => {
    if (!currentMedication || !newDoseTime) return;

    const newDose = {
      id: `${currentMedication.id}_${Date.now()}`,
      time: newDoseTime,
      status: 'pending' as const
    };

    // Trier les doses par heure
    const updatedDoses = [...currentMedication.doses, newDose]
      .sort((a, b) => a.time.localeCompare(b.time));

    setCurrentMedication({
      ...currentMedication,
      doses: updatedDoses
    });

    setNewDoseTime('');
  };

  const handleRemoveDose = (doseId: string) => {
    if (!currentMedication) return;
    
    if (currentMedication.doses.length <= 1) {
      toast({
        title: "Action impossible",
        description: "Le médicament doit avoir au moins une dose",
        variant: "destructive"
      });
      return;
    }
    
    setCurrentMedication({
      ...currentMedication,
      doses: currentMedication.doses.filter(dose => dose.id !== doseId)
    });
  };
  
  const formatDateTitle = (date: Date): string => {
    if (isToday(date)) return "Aujourd'hui";
    if (isTomorrow(date)) return "Demain";
    if (isYesterday(date)) return "Hier";
    
    return format(date, 'EEEE d MMMM', { locale: fr });
  };
  
  const getStatusBadge = (status: MedicationDose['status']) => {
    switch (status) {
      case 'completed':
        return (
          <Badge className="bg-medifinder-primary text-white">
            <Check size={12} className="mr-1" /> Pris
          </Badge>
        );
      case 'missed':
        return (
          <Badge variant="destructive">
            <AlertTriangle size={12} className="mr-1" /> Manqué
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-amber-500 border-amber-500">
            À prendre
          </Badge>
        );
    }
  };
  
  // Jours à mettre en évidence dans le calendrier
  const highlightedDays = getMedicationDaysForHighlight();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-medifinder-primary"></div>
      </div>
    );
  }
  
  return (
    <div className="pb-16">
      <div className="mb-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(newDate) => newDate && setDate(newDate)}
          className="bg-white p-3 rounded-lg border shadow-sm pointer-events-auto"
          modifiers={{
            highlighted: highlightedDays
          }}
          modifiersClassNames={{
            highlighted: "bg-medifinder-light text-medifinder-primary font-bold"
          }}
        />
      </div>
      
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-medium capitalize">
          {formatDateTitle(date)}
        </h2>
        <Button 
          size="sm" 
          className="bg-medifinder-primary hover:bg-medifinder-dark"
          onClick={() => setIsNewMedicationOpen(true)}
        >
          <PlusCircle size={16} className="mr-1" /> Ajouter
        </Button>
      </div>
      
      {filteredSchedules.length > 0 ? (
        <div className="space-y-3">
          {filteredSchedules.map(schedule => (
            <Card key={schedule.id} className="overflow-hidden">
              <div className="h-1" style={{ backgroundColor: schedule.color }} />
              <CardContent className="p-3">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium">{schedule.medicationName}</h3>
                    <p className="text-xs text-gray-500">{schedule.dosage}</p>
                    {schedule.notes && (
                      <p className="text-xs italic text-gray-500 mt-1">{schedule.notes}</p>
                    )}
                  </div>
                  <div className="flex space-x-1">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => {
                        setCurrentMedication(schedule);
                        setIsEditMedicationOpen(true);
                      }}
                    >
                      <Pencil size={14} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => handleDeleteMedication(schedule.id)}
                    >
                      <Trash size={14} />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {schedule.doses.map(dose => (
                    <div 
                      key={dose.id} 
                      className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center">
                        <div className="bg-gray-200 rounded-full p-1 mr-3">
                          <Clock size={16} />
                        </div>
                        <span>{dose.time}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {getStatusBadge(dose.status)}
                        
                        {dose.status === 'pending' && (
                          <Button 
                            size="sm"
                            variant="ghost"
                            className="h-7 text-medifinder-primary hover:text-medifinder-dark hover:bg-medifinder-light"
                            onClick={() => handleDoseStatus(schedule.id, dose.id, 'completed')}
                          >
                            <Check size={14} className="mr-1" /> Marquer pris
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-lg border">
          <CalendarIcon size={48} className="text-gray-300 mb-2" />
          <p className="text-gray-500 mb-3 text-center">Aucun médicament programmé pour cette date</p>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsNewMedicationOpen(true)}
          >
            Ajouter un médicament
          </Button>
        </div>
      )}
      
      {/* Dialog pour ajouter un médicament */}
      <Dialog open={isNewMedicationOpen} onOpenChange={setIsNewMedicationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajouter un médicament</DialogTitle>
            <DialogDescription>
              Ajoutez un nouveau médicament à prendre le {format(date, 'dd/MM/yyyy')}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="medication-name">Nom du médicament *</Label>
              <Input 
                id="medication-name" 
                placeholder="ex: Paracétamol"
                value={newMedication.medicationName}
                onChange={(e) => setNewMedication(prev => ({ ...prev, medicationName: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="medication-dosage">Dosage *</Label>
              <Input 
                id="medication-dosage" 
                placeholder="ex: 1 comprimé (500mg)"
                value={newMedication.dosage}
                onChange={(e) => setNewMedication(prev => ({ ...prev, dosage: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="medication-time">Heure de prise *</Label>
              <Input 
                id="medication-time" 
                type="time"
                value={newMedication.time}
                onChange={(e) => setNewMedication(prev => ({ ...prev, time: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="medication-frequency">Fréquence</Label>
              <Select 
                value={newMedication.frequency}
                onValueChange={(value) => setNewMedication(prev => ({ ...prev, frequency: value }))}
              >
                <SelectTrigger id="medication-frequency">
                  <SelectValue placeholder="Sélectionnez une fréquence" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Quotidien</SelectItem>
                  <SelectItem value="weekly">Hebdomadaire</SelectItem>
                  <SelectItem value="specific-days">Jours spécifiques</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="medication-notes">Notes (optionnel)</Label>
              <Input 
                id="medication-notes" 
                placeholder="Notes ou instructions supplémentaires"
                value={newMedication.notes}
                onChange={(e) => setNewMedication(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Couleur</Label>
              <div className="flex gap-2 flex-wrap">
                {colors.map(color => (
                  <button
                    key={color}
                    type="button"
                    className={`h-6 w-6 rounded-full ${newMedication.color === color ? 'ring-2 ring-offset-2 ring-medifinder-primary' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setNewMedication(prev => ({ ...prev, color }))}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsNewMedicationOpen(false)}
            >
              Annuler
            </Button>
            <Button 
              className="bg-medifinder-primary hover:bg-medifinder-dark"
              onClick={handleAddMedication}
            >
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Dialog pour modifier un médicament */}
      <Dialog open={isEditMedicationOpen} onOpenChange={setIsEditMedicationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier le médicament</DialogTitle>
          </DialogHeader>
          
          {currentMedication && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-medication-name">Nom du médicament</Label>
                <Input 
                  id="edit-medication-name" 
                  value={currentMedication.medicationName}
                  onChange={(e) => setCurrentMedication({
                    ...currentMedication,
                    medicationName: e.target.value
                  })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-medication-dosage">Dosage</Label>
                <Input 
                  id="edit-medication-dosage" 
                  value={currentMedication.dosage}
                  onChange={(e) => setCurrentMedication({
                    ...currentMedication,
                    dosage: e.target.value
                  })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-medication-frequency">Fréquence</Label>
                <Select 
                  value={currentMedication.frequency}
                  onValueChange={(value) => setCurrentMedication({
                    ...currentMedication,
                    frequency: value as any
                  })}
                >
                  <SelectTrigger id="edit-medication-frequency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Quotidien</SelectItem>
                    <SelectItem value="weekly">Hebdomadaire</SelectItem>
                    <SelectItem value="specific-days">Jours spécifiques</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-medication-notes">Notes</Label>
                <Input 
                  id="edit-medication-notes" 
                  value={currentMedication.notes || ''}
                  onChange={(e) => setCurrentMedication({
                    ...currentMedication,
                    notes: e.target.value
                  })}
                  placeholder="Notes ou instructions supplémentaires"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Couleur</Label>
                <div className="flex gap-2 flex-wrap">
                  {colors.map(color => (
                    <button
                      key={color}
                      type="button"
                      className={`h-6 w-6 rounded-full ${currentMedication.color === color ? 'ring-2 ring-offset-2 ring-medifinder-primary' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setCurrentMedication({
                        ...currentMedication,
                        color
                      })}
                    />
                  ))}
                </div>
              </div>
              
              {/* Gestion des doses */}
              <div className="border-t pt-4 mt-4">
                <h4 className="font-medium mb-3">Heures de prise</h4>
                
                <div className="space-y-2 mb-4">
                  {currentMedication.doses.map((dose) => (
                    <div key={dose.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <Clock size={16} className="mr-2 text-gray-500" />
                        <span>{dose.time}</span>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="h-8 w-8 p-0 text-red-500"
                        onClick={() => handleRemoveDose(dose.id)}
                      >
                        <Trash size={14} />
                      </Button>
                    </div>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <Input 
                    type="time"
                    value={newDoseTime}
                    onChange={(e) => setNewDoseTime(e.target.value)}
                    placeholder="Nouvelle heure"
                  />
                  <Button 
                    variant="outline"
                    onClick={handleAddDose}
                    disabled={!newDoseTime}
                  >
                    Ajouter
                  </Button>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsEditMedicationOpen(false)}
            >
              Annuler
            </Button>
            <Button 
              className="bg-medifinder-primary hover:bg-medifinder-dark"
              onClick={handleEditMedication}
            >
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OptimizedMedicationTracker;
