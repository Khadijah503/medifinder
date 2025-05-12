
import React from 'react';
import { User, Settings, LogOut, FileText, CreditCard, Bell, Heart, HelpCircle } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    // For now this is just navigation, in a real app with auth we would sign out the user
    navigate('/login');
  };

  return (
    <div className="h-screen flex flex-col">
      <HeaderBar title="Mon Profil" showBackButton className="fixed top-0 left-0 right-0 z-30" />
      
      <div className="px-4 py-6 pt-16 pb-20 overflow-auto">
        {/* Profile Header */}
        <div className="flex items-center mb-8">
          <div className="h-20 w-20 rounded-full overflow-hidden mr-4">
            <img 
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop"
              alt="Profile" 
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Michel Durant</h2>
            <p className="text-gray-500">michel.durant@example.com</p>
            <button 
              className="text-medifinder-primary text-sm mt-1"
              onClick={() => handleNavigation('/profile/edit')}
            >
              Modifier le profil
            </button>
          </div>
        </div>
        
        {/* Menu Sections */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Compte</h3>
            <div className="bg-white rounded-xl overflow-hidden">
              <button 
                className="w-full flex items-center justify-between p-4 border-b border-gray-100"
                onClick={() => handleNavigation('/prescriptions')}
              >
                <div className="flex items-center">
                  <FileText size={20} className="text-medifinder-primary mr-3" />
                  <span>Mes ordonnances</span>
                </div>
                <span className="text-gray-400">{'>'}</span>
              </button>
              <button 
                className="w-full flex items-center justify-between p-4 border-b border-gray-100"
                onClick={() => handleNavigation('/favorites')}
              >
                <div className="flex items-center">
                  <Heart size={20} className="text-medifinder-primary mr-3" />
                  <span>Favoris</span>
                </div>
                <span className="text-gray-400">{'>'}</span>
              </button>
              <button 
                className="w-full flex items-center justify-between p-4 border-b border-gray-100"
                onClick={() => handleNavigation('/payment-methods')}
              >
                <div className="flex items-center">
                  <CreditCard size={20} className="text-medifinder-primary mr-3" />
                  <span>Méthodes de paiement</span>
                </div>
                <span className="text-gray-400">{'>'}</span>
              </button>
              <button 
                className="w-full flex items-center justify-between p-4"
                onClick={() => handleNavigation('/notifications')}
              >
                <div className="flex items-center">
                  <Bell size={20} className="text-medifinder-primary mr-3" />
                  <span>Notifications</span>
                </div>
                <span className="text-gray-400">{'>'}</span>
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Préférences</h3>
            <div className="bg-white rounded-xl overflow-hidden">
              <button 
                className="w-full flex items-center justify-between p-4 border-b border-gray-100"
                onClick={() => handleNavigation('/settings')}
              >
                <div className="flex items-center">
                  <Settings size={20} className="text-medifinder-primary mr-3" />
                  <span>Paramètres</span>
                </div>
                <span className="text-gray-400">{'>'}</span>
              </button>
              <button 
                className="w-full flex items-center justify-between p-4 border-b border-gray-100"
                onClick={() => handleNavigation('/about')}
              >
                <div className="flex items-center">
                  <HelpCircle size={20} className="text-medifinder-primary mr-3" />
                  <span>À propos</span>
                </div>
                <span className="text-gray-400">{'>'}</span>
              </button>
              <button 
                className="w-full flex items-center justify-between p-4"
                onClick={() => handleNavigation('/faq')}
              >
                <div className="flex items-center">
                  <HelpCircle size={20} className="text-medifinder-primary mr-3" />
                  <span>FAQ</span>
                </div>
                <span className="text-gray-400">{'>'}</span>
              </button>
            </div>
          </div>
          
          <button 
            className="w-full flex items-center justify-center p-4 mt-8 text-red-500"
            onClick={handleLogout}
          >
            <LogOut size={20} className="mr-2" />
            <span>Se déconnecter</span>
          </button>
        </div>
      </div>
      
      <NavBar />
    </div>
  );
};

export default ProfilePage;
