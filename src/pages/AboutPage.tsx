
import React from 'react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';

export const AboutPage = () => {
  return (
    <div className="h-screen flex flex-col">
      <HeaderBar title="À propos" showBackButton className="fixed top-0 left-0 right-0 z-30" />
      
      <div className="px-4 pt-16 pb-20 flex-1 overflow-auto">
        <div className="bg-white rounded-lg p-5 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">MediFinder</h2>
          <p className="text-gray-600 mb-4">
            MediFinder est une application qui vous permet de trouver facilement des médicaments, de scanner vos ordonnances et de suivre vos traitements.
          </p>
          
          <h3 className="font-medium text-lg mb-2">Notre mission</h3>
          <p className="text-gray-600 mb-4">
            Faciliter l'accès aux médicaments et aux informations de santé pour tous les patients, partout.
          </p>
          
          <h3 className="font-medium text-lg mb-2">Comment ça marche</h3>
          <p className="text-gray-600 mb-4">
            MediFinder vous permet de rechercher des médicaments, de consulter leur disponibilité dans les pharmacies à proximité, et de commander directement depuis l'application.
          </p>
          
          <h3 className="font-medium text-lg mb-2">Notre équipe</h3>
          <p className="text-gray-600 mb-4">
            Nous sommes une équipe de professionnels passionnés par la santé et la technologie, déterminés à améliorer l'expérience des patients.
          </p>
          
          <h3 className="font-medium text-lg mb-2">Contact</h3>
          <p className="text-gray-600">
            Email: contact@medifinder.com<br />
            Téléphone: +123 456 789<br />
            Adresse: 123 Rue de la Santé, Ville, Pays
          </p>
        </div>
      </div>
      
      <NavBar />
    </div>
  );
};
