
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar as CalendarIcon, X, User, MapPin, Mail, Phone, Save } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { currentUser } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const { toast } = useToast();
  const [user, setUser] = useState(currentUser);
  
  // Profile settings form state
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");
  
  // Address form state
  const [street, setStreet] = useState(user.address?.street || "");
  const [city, setCity] = useState(user.address?.city || "");
  const [postalCode, setPostalCode] = useState(user.address?.postalCode || "");
  
  // Date picker state
  const [date, setDate] = useState<Date | undefined>(undefined);
  
  // Medical history form state
  const [selectedConditions, setSelectedConditions] = useState<Record<string, boolean>>({
    hypertension: false,
    diabetes: false,
    asthma: false,
    allergies: false,
  });
  
  const handleSaveProfile = () => {
    setUser(prev => ({
      ...prev,
      name,
      email,
      phone,
      address: {
        street,
        city,
        postalCode
      }
    }));
    
    toast({
      title: "Profil mis à jour",
      description: "Vos informations ont été enregistrées avec succès.",
    });
  };
  
  const handleAddMedicalHistory = () => {
    toast({
      title: "Historique médical mis à jour",
      description: "Votre historique médical a été enregistré.",
    });
  };
  
  const handleProfileUpdate = (field: string, value: string) => {
    switch(field) {
      case 'name':
        setName(value);
        break;
      case 'email':
        setEmail(value);
        break;
      case 'phone':
        setPhone(value);
        break;
      case 'street':
        setStreet(value);
        break;
      case 'city':
        setCity(value);
        break;
      case 'postalCode':
        setPostalCode(value);
        break;
    }
  };
  
  const handleConditionToggle = (condition: string) => {
    setSelectedConditions(prev => ({
      ...prev,
      [condition]: !prev[condition]
    }));
  };
  
  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Mon Profil</h1>
          
          <Tabs defaultValue="profile">
            <TabsList className="mb-4">
              <TabsTrigger value="profile">Profil</TabsTrigger>
              <TabsTrigger value="medical">Historique Médical</TabsTrigger>
              <TabsTrigger value="orders">Commandes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="profile">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Nom complet</Label>
                      <div className="flex mt-1">
                        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50">
                          <User className="h-4 w-4 text-gray-400" />
                        </span>
                        <Input
                          id="name"
                          placeholder="Votre nom"
                          value={name}
                          onChange={(e) => handleProfileUpdate('name', e.target.value)}
                          className="rounded-l-none"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <div className="flex mt-1">
                        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50">
                          <Mail className="h-4 w-4 text-gray-400" />
                        </span>
                        <Input
                          id="email"
                          type="email"
                          placeholder="votre@email.com"
                          value={email}
                          onChange={(e) => handleProfileUpdate('email', e.target.value)}
                          className="rounded-l-none"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Téléphone</Label>
                      <div className="flex mt-1">
                        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50">
                          <Phone className="h-4 w-4 text-gray-400" />
                        </span>
                        <Input
                          id="phone"
                          placeholder="+221 XX XXX XX XX"
                          value={phone}
                          onChange={(e) => handleProfileUpdate('phone', e.target.value)}
                          className="rounded-l-none"
                        />
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <h3 className="font-medium mb-2 flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        Adresse
                      </h3>
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <Label htmlFor="street">Rue</Label>
                          <Input
                            id="street"
                            placeholder="Rue des Flamboyants"
                            value={street}
                            onChange={(e) => handleProfileUpdate('street', e.target.value)}
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="city">Ville</Label>
                            <Input
                              id="city"
                              placeholder="Dakar"
                              value={city}
                              onChange={(e) => handleProfileUpdate('city', e.target.value)}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="postalCode">Code postal</Label>
                            <Input
                              id="postalCode"
                              placeholder="10000"
                              value={postalCode}
                              onChange={(e) => handleProfileUpdate('postalCode', e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <Button onClick={handleSaveProfile} className="bg-medifinder-primary hover:bg-medifinder-accent">
                        <Save className="h-4 w-4 mr-2" />
                        Enregistrer les modifications
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="medical">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-3">Conditions médicales</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(selectedConditions).map(([condition, selected]) => (
                          <div 
                            key={condition}
                            className={`border rounded-md p-3 cursor-pointer ${
                              selected ? 'border-medifinder-primary bg-medifinder-light' : 'border-gray-200'
                            }`}
                            onClick={() => handleConditionToggle(condition)}
                          >
                            <div className="flex justify-between items-center">
                              <span className="capitalize">{condition}</span>
                              {selected && (
                                <div className="bg-medifinder-primary rounded-full h-4 w-4 flex items-center justify-center">
                                  <X className="h-3 w-3 text-white" />
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="text-lg font-medium mb-3">Date de dernière consultation</h3>
                      <div>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP", { locale: fr }) : "Sélectionner une date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <Button 
                        onClick={handleAddMedicalHistory}
                        className="bg-medifinder-primary hover:bg-medifinder-accent"
                      >
                        Enregistrer l'historique médical
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="orders">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <p className="text-gray-500">Aucune commande récente</p>
                    <Button 
                      className="mt-4 bg-medifinder-primary hover:bg-medifinder-accent"
                      onClick={() => window.location.href = "/medicines"}
                    >
                      Parcourir les médicaments
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppLayout>
  );
};

export default Profile;
