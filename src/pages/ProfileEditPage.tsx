
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderBar from '@/components/HeaderBar';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Camera } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  bio: string;
  avatar: string;
}

const defaultProfile: UserProfile = {
  name: 'Michel Durant',
  email: 'michel.durant@example.com',
  phone: '+221 77 123 45 67',
  address: 'Avenue de la République, Dakar',
  bio: 'Utilisateur de MediFinder depuis 2024.',
  avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop'
};

const ProfileEditPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userProfile, setUserProfile] = useLocalStorage<UserProfile>('user-profile', defaultProfile);
  const [profile, setProfile] = useState<UserProfile>(userProfile);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSave = () => {
    setUserProfile(profile);
    toast({
      title: "Profil mis à jour",
      description: "Vos informations ont été enregistrées avec succès.",
    });
    navigate('/profile');
  };

  const handleUploadClick = () => {
    // Cette fonction serait reliée à une API réelle pour l'upload d'image
    toast({
      title: "Téléchargement d'image",
      description: "Fonctionnalité à implémenter avec Supabase Storage",
    });
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderBar 
        showBackButton 
        title="Modifier le profil" 
        className="z-30"
      />
      
      <div className="p-4 pt-20">
        <div className="mb-6 flex flex-col items-center">
          <div className="relative">
            <div className="h-24 w-24 rounded-full overflow-hidden">
              <img 
                src={profile.avatar || "https://via.placeholder.com/200"}
                alt="Profile" 
                className="h-full w-full object-cover"
              />
            </div>
            <button 
              className="absolute bottom-0 right-0 bg-medifinder-primary text-white p-2 rounded-full"
              onClick={handleUploadClick}
            >
              <Camera size={16} />
            </button>
          </div>
          <button 
            className="mt-2 text-sm text-medifinder-primary"
            onClick={handleUploadClick}
          >
            Changer la photo
          </button>
        </div>
        
        <div className="space-y-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="space-y-2">
            <Label htmlFor="name">Nom complet</Label>
            <Input 
              id="name" 
              name="name" 
              value={profile.name} 
              onChange={handleInputChange} 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              value={profile.email} 
              onChange={handleInputChange} 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Téléphone</Label>
            <Input 
              id="phone" 
              name="phone" 
              value={profile.phone} 
              onChange={handleInputChange} 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address">Adresse</Label>
            <Input 
              id="address" 
              name="address" 
              value={profile.address} 
              onChange={handleInputChange} 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea 
              id="bio" 
              name="bio" 
              value={profile.bio} 
              onChange={handleInputChange}
              rows={3} 
            />
          </div>
        </div>
        
        <div className="mt-6">
          <Button 
            className="w-full bg-medifinder-primary hover:bg-medifinder-dark"
            onClick={handleSave}
          >
            Enregistrer les modifications
          </Button>
          
          <Button 
            variant="outline"
            className="w-full mt-3"
            onClick={() => navigate('/profile')}
          >
            Annuler
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileEditPage;
