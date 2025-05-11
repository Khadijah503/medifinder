
import React from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, MapPin, Phone, Mail, Clock, FileText } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/data/mockData";

const Profile = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [userData, setUserData] = React.useState(currentUser);

  const handleSave = () => {
    // Here you would normally save to a database
    setIsEditing(false);
    console.log("Saving user data:", userData);
  };

  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Mon Profil</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Profile info card */}
            <Card className="md:col-span-2">
              <CardHeader className="bg-medifinder-light flex flex-row items-center justify-between pb-4">
                <h2 className="text-xl font-bold">Information Personnelles</h2>
                {isEditing ? (
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => setIsEditing(false)}>Annuler</Button>
                    <Button className="bg-medifinder-primary hover:bg-medifinder-accent" onClick={handleSave}>Enregistrer</Button>
                  </div>
                ) : (
                  <Button variant="outline" onClick={() => setIsEditing(true)}>Modifier</Button>
                )}
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-6 mb-8">
                  <div className="flex flex-col items-center">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src="/placeholder.svg" alt={userData.name} />
                      <AvatarFallback className="bg-medifinder-primary text-white text-2xl">
                        {userData.name.split(' ').map(name => name[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button variant="link" size="sm" className="mt-2 text-medifinder-primary">
                        Changer la photo
                      </Button>
                    )}
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nom complet</Label>
                        {isEditing ? (
                          <Input 
                            id="name" 
                            value={userData.name} 
                            onChange={(e) => setUserData({...userData, name: e.target.value})}
                          />
                        ) : (
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2 text-medifinder-primary" />
                            <span>{userData.name}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        {isEditing ? (
                          <Input 
                            id="email" 
                            type="email" 
                            value={userData.email} 
                            onChange={(e) => setUserData({...userData, email: e.target.value})}
                          />
                        ) : (
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 mr-2 text-medifinder-primary" />
                            <span>{userData.email}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone</Label>
                        {isEditing ? (
                          <Input 
                            id="phone" 
                            value={userData.phone || ''} 
                            onChange={(e) => setUserData({...userData, phone: e.target.value})}
                          />
                        ) : (
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-2 text-medifinder-primary" />
                            <span>{userData.phone || 'Non renseigné'}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Adresse</Label>
                        {isEditing ? (
                          <Input 
                            id="address" 
                            value={userData.address?.street || ''} 
                            onChange={(e) => setUserData({
                              ...userData, 
                              address: {
                                ...(userData.address || {}),
                                street: e.target.value
                              }
                            })}
                          />
                        ) : (
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 text-medifinder-primary" />
                            <span>{userData.address ? `${userData.address.street}, ${userData.address.city}` : 'Non renseignée'}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {isEditing && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">Ville</Label>
                          <Input 
                            id="city" 
                            value={userData.address?.city || ''} 
                            onChange={(e) => setUserData({
                              ...userData, 
                              address: {
                                ...(userData.address || {}),
                                city: e.target.value
                              }
                            })}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="postalCode">Code postal</Label>
                          <Input 
                            id="postalCode" 
                            value={userData.address?.postalCode || ''} 
                            onChange={(e) => setUserData({
                              ...userData, 
                              address: {
                                ...(userData.address || {}),
                                postalCode: e.target.value
                              }
                            })}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick actions */}
            <Card>
              <CardHeader className="bg-medifinder-light">
                <h2 className="text-xl font-bold">Actions rapides</h2>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  Mes ordonnances
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="mr-2 h-4 w-4" />
                  Historique des commandes
                </Button>
                <Button variant="outline" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
                  Se déconnecter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Profile;
