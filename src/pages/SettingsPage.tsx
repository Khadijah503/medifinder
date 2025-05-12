
import React, { useState } from 'react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const SettingsPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("fr");
  const [location, setLocation] = useState(true);
  
  return (
    <div className="h-screen flex flex-col">
      <HeaderBar title="Paramètres" showBackButton className="fixed top-0 left-0 right-0 z-30" />
      
      <div className="px-4 pt-16 pb-20 flex-1 overflow-auto">
        <div className="space-y-6">
          {/* Notifications */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Notifications</h3>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <Label htmlFor="notifications" className="flex-1">
                  Notifications push
                </Label>
                <Switch
                  id="notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>
              <div className="p-4 flex justify-between items-center">
                <Label htmlFor="reminders" className="flex-1">
                  Rappels de traitements
                </Label>
                <Switch
                  id="reminders"
                  defaultChecked
                />
              </div>
            </div>
          </div>
          
          {/* Appearance */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Apparence</h3>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <Label htmlFor="darkmode" className="flex-1">
                  Mode sombre
                </Label>
                <Switch
                  id="darkmode"
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
              </div>
              <div className="p-4 flex justify-between items-center">
                <Label className="flex-1">Langue</Label>
                <Select defaultValue={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          {/* Privacy */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Confidentialité</h3>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <Label htmlFor="location" className="flex-1">
                  Partager ma localisation
                </Label>
                <Switch
                  id="location"
                  checked={location}
                  onCheckedChange={setLocation}
                />
              </div>
              <div className="p-4 border-b border-gray-100">
                <button className="text-medifinder-primary">
                  Gérer les données personnelles
                </button>
              </div>
              <div className="p-4">
                <button className="text-medifinder-primary">
                  Politique de confidentialité
                </button>
              </div>
            </div>
          </div>
          
          {/* Account */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Compte</h3>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <button className="text-medifinder-primary">
                  Changer le mot de passe
                </button>
              </div>
              <div className="p-4">
                <button className="text-red-500">
                  Supprimer mon compte
                </button>
              </div>
            </div>
          </div>
          
          <div className="text-center text-gray-500 text-sm py-4">
            Version 1.0.0
          </div>
        </div>
      </div>
      
      <NavBar />
    </div>
  );
};
