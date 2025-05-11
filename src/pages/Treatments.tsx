
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { 
  Bell, Calendar as CalendarIcon, Plus, Edit2, Trash2, Clock, CheckCircle, AlertCircle 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

// Mock treatments
const initialTreatments = [
  {
    id: "1",
    name: "Paracétamol",
    time: "08:00",
    days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
    startDate: new Date(2025, 4, 1),
    endDate: new Date(2025, 4, 15),
    notifications: true,
    dosage: "500mg",
    notes: "À prendre avec de l'eau",
  },
  {
    id: "2",
    name: "Antibiotique",
    time: "20:00",
    days: ["mon", "wed", "fri"],
    startDate: new Date(2025, 4, 5),
    endDate: new Date(2025, 4, 25),
    notifications: true,
    dosage: "250mg",
    notes: "À prendre après le repas",
  }
];

const daysOfWeek = [
  { value: "mon", label: "Lun" },
  { value: "tue", label: "Mar" },
  { value: "wed", label: "Mer" },
  { value: "thu", label: "Jeu" },
  { value: "fri", label: "Ven" },
  { value: "sat", label: "Sam" },
  { value: "sun", label: "Dim" },
];

const Treatments = () => {
  const [treatments, setTreatments] = useState(initialTreatments);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentTreatment, setCurrentTreatment] = useState<any>(null);
  const [newTreatment, setNewTreatment] = useState({
    name: "",
    time: "08:00",
    days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
    startDate: new Date(),
    endDate: new Date(new Date().setDate(new Date().getDate() + 7)),
    notifications: true,
    dosage: "",
    notes: "",
  });
  
  const { toast } = useToast();

  const handleAddTreatment = () => {
    const treatment = {
      ...newTreatment,
      id: Date.now().toString(),
    };
    
    setTreatments(prev => [...prev, treatment]);
    setNewTreatment({
      name: "",
      time: "08:00",
      days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 7)),
      notifications: true,
      dosage: "",
      notes: "",
    });
    
    setIsAddDialogOpen(false);
    toast({
      title: "Traitement ajouté",
      description: "Votre traitement a été ajouté avec succès",
    });
  };

  const handleEditTreatment = () => {
    setTreatments(prev => 
      prev.map(t => t.id === currentTreatment.id ? currentTreatment : t)
    );
    
    setIsEditDialogOpen(false);
    toast({
      title: "Traitement modifié",
      description: "Votre traitement a été modifié avec succès",
    });
  };

  const handleDeleteTreatment = (id: string) => {
    setTreatments(prev => prev.filter(t => t.id !== id));
    
    toast({
      title: "Traitement supprimé",
      description: "Votre traitement a été supprimé avec succès",
    });
  };

  const toggleDay = (treatment: any, day: string) => {
    const updatedDays = treatment.days.includes(day)
      ? treatment.days.filter((d: string) => d !== day)
      : [...treatment.days, day];
    
    return {
      ...treatment,
      days: updatedDays,
    };
  };

  // Filter treatments for the selected date
  const getTreatmentsForDate = (date: Date) => {
    const dayName = format(date, "EEE", { locale: fr }).toLowerCase();
    
    return treatments.filter(treatment => {
      const isAfterStart = date >= new Date(treatment.startDate);
      const isBeforeEnd = date <= new Date(treatment.endDate);
      const isOnSelectedDay = treatment.days.includes(dayName);
      
      return isAfterStart && isBeforeEnd && isOnSelectedDay;
    });
  };

  const selectedDateTreatments = selectedDate ? getTreatmentsForDate(selectedDate) : [];

  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Calendrier de Traitements</h1>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-medifinder-primary hover:bg-medifinder-accent">
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter un traitement
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Ajouter un traitement</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nom du médicament</Label>
                    <Input
                      id="name"
                      value={newTreatment.name}
                      onChange={(e) => setNewTreatment({...newTreatment, name: e.target.value})}
                      placeholder="Ex: Paracétamol"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="dosage">Dosage</Label>
                    <Input
                      id="dosage"
                      value={newTreatment.dosage}
                      onChange={(e) => setNewTreatment({...newTreatment, dosage: e.target.value})}
                      placeholder="Ex: 500mg"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time">Heure de prise</Label>
                    <Input
                      id="time"
                      type="time"
                      value={newTreatment.time}
                      onChange={(e) => setNewTreatment({...newTreatment, time: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Jours de prise</Label>
                    <div className="flex justify-between">
                      {daysOfWeek.map((day) => (
                        <Button
                          key={day.value}
                          type="button"
                          variant={newTreatment.days.includes(day.value) ? "default" : "outline"}
                          className={`w-8 h-8 p-0 ${newTreatment.days.includes(day.value) ? "bg-medifinder-primary" : ""}`}
                          onClick={() => setNewTreatment(toggleDay(newTreatment, day.value))}
                        >
                          {day.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label>Date de début</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {format(newTreatment.startDate, "dd/MM/yyyy")}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={newTreatment.startDate}
                            onSelect={(date) => date && setNewTreatment({...newTreatment, startDate: date})}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="grid gap-2">
                      <Label>Date de fin</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {format(newTreatment.endDate, "dd/MM/yyyy")}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={newTreatment.endDate}
                            onSelect={(date) => date && setNewTreatment({...newTreatment, endDate: date})}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Input
                      id="notes"
                      value={newTreatment.notes}
                      onChange={(e) => setNewTreatment({...newTreatment, notes: e.target.value})}
                      placeholder="Ex: À prendre avec de l'eau"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={newTreatment.notifications}
                      onCheckedChange={(checked) => setNewTreatment({...newTreatment, notifications: checked})}
                    />
                    <Label>Activer les notifications</Label>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Annuler
                  </Button>
                  <Button 
                    onClick={handleAddTreatment}
                    disabled={!newTreatment.name}
                    className="bg-medifinder-primary hover:bg-medifinder-accent"
                  >
                    Ajouter
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Card className="md:col-span-5 lg:col-span-4">
              <CardContent className="p-0">
                <div className="p-4 border-b">
                  <h2 className="font-semibold">Calendrier</h2>
                </div>
                <div className="p-2">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md"
                  />
                  <div className="px-2 py-4">
                    <h3 className="text-sm font-medium mb-2">Légende</h3>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-3 h-3 rounded-full bg-medifinder-primary"></div>
                      <span>Jour de traitement</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="md:col-span-7 lg:col-span-8">
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="flex items-center mb-4">
                    <CalendarIcon className="h-5 w-5 mr-2 text-medifinder-primary" />
                    <h2 className="font-semibold">
                      {selectedDate ? format(selectedDate, "EEEE dd MMMM yyyy", { locale: fr }) : ""}
                    </h2>
                  </div>

                  {selectedDateTreatments.length > 0 ? (
                    <div className="space-y-4">
                      {selectedDateTreatments.map((treatment) => (
                        <div
                          key={treatment.id}
                          className="p-3 border rounded-lg flex justify-between items-center"
                        >
                          <div className="flex items-center">
                            <div className="bg-medifinder-light p-2 rounded-md mr-3">
                              <Bell className="h-5 w-5 text-medifinder-primary" />
                            </div>
                            <div>
                              <h3 className="font-medium">{treatment.name}</h3>
                              <div className="flex items-center text-sm text-gray-500">
                                <Clock className="h-3 w-3 mr-1" />
                                <span>{treatment.time}</span>
                                {treatment.dosage && (
                                  <span className="ml-2">{treatment.dosage}</span>
                                )}
                              </div>
                              {treatment.notes && (
                                <p className="text-xs text-gray-500 mt-1">{treatment.notes}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setCurrentTreatment(treatment);
                                setIsEditDialogOpen(true);
                              }}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-500"
                              onClick={() => handleDeleteTreatment(treatment.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 px-4">
                      <AlertCircle className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-gray-500">
                        Aucun traitement prévu pour cette date
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h2 className="font-semibold mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                    Tous vos traitements
                  </h2>
                  
                  {treatments.length > 0 ? (
                    <div className="space-y-3">
                      {treatments.map((treatment) => (
                        <div
                          key={treatment.id}
                          className="p-3 border rounded-lg flex justify-between items-center"
                        >
                          <div>
                            <h3 className="font-medium">{treatment.name}</h3>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {daysOfWeek
                                .filter(day => treatment.days.includes(day.value))
                                .map(day => (
                                  <span
                                    key={day.value}
                                    className="text-xs bg-gray-100 px-1.5 py-0.5 rounded"
                                  >
                                    {day.label}
                                  </span>
                                ))
                              }
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Du {format(new Date(treatment.startDate), "dd/MM/yyyy")} au {format(new Date(treatment.endDate), "dd/MM/yyyy")}
                            </div>
                          </div>
                          <div className="flex items-center">
                            {treatment.notifications && (
                              <Bell className="h-4 w-4 text-medifinder-primary mr-3" />
                            )}
                            <div className="flex space-x-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => {
                                  setCurrentTreatment(treatment);
                                  setIsEditDialogOpen(true);
                                }}
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-500"
                                onClick={() => handleDeleteTreatment(treatment.id)}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-gray-500">
                        Vous n'avez pas encore ajouté de traitement
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Treatment Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Modifier le traitement</DialogTitle>
          </DialogHeader>
          {currentTreatment && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Nom du médicament</Label>
                <Input
                  id="edit-name"
                  value={currentTreatment.name}
                  onChange={(e) => setCurrentTreatment({...currentTreatment, name: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-dosage">Dosage</Label>
                <Input
                  id="edit-dosage"
                  value={currentTreatment.dosage}
                  onChange={(e) => setCurrentTreatment({...currentTreatment, dosage: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-time">Heure de prise</Label>
                <Input
                  id="edit-time"
                  type="time"
                  value={currentTreatment.time}
                  onChange={(e) => setCurrentTreatment({...currentTreatment, time: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label>Jours de prise</Label>
                <div className="flex justify-between">
                  {daysOfWeek.map((day) => (
                    <Button
                      key={day.value}
                      type="button"
                      variant={currentTreatment.days.includes(day.value) ? "default" : "outline"}
                      className={`w-8 h-8 p-0 ${currentTreatment.days.includes(day.value) ? "bg-medifinder-primary" : ""}`}
                      onClick={() => setCurrentTreatment(toggleDay(currentTreatment, day.value))}
                    >
                      {day.label}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Date de début</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(new Date(currentTreatment.startDate), "dd/MM/yyyy")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={new Date(currentTreatment.startDate)}
                        onSelect={(date) => date && setCurrentTreatment({...currentTreatment, startDate: date})}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid gap-2">
                  <Label>Date de fin</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(new Date(currentTreatment.endDate), "dd/MM/yyyy")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={new Date(currentTreatment.endDate)}
                        onSelect={(date) => date && setCurrentTreatment({...currentTreatment, endDate: date})}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-notes">Notes</Label>
                <Input
                  id="edit-notes"
                  value={currentTreatment.notes}
                  onChange={(e) => setCurrentTreatment({...currentTreatment, notes: e.target.value})}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={currentTreatment.notifications}
                  onCheckedChange={(checked) => setCurrentTreatment({...currentTreatment, notifications: checked})}
                />
                <Label>Activer les notifications</Label>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Annuler
            </Button>
            <Button 
              onClick={handleEditTreatment}
              className="bg-medifinder-primary hover:bg-medifinder-accent"
            >
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default Treatments;
