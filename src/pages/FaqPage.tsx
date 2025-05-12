
import React from 'react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FaqPage = () => {
  const faqItems = [
    {
      question: "Comment scanner une ordonnance ?",
      answer: "Pour scanner une ordonnance, accédez à la page Scanner depuis le menu principal. Placez votre ordonnance sur une surface plane et bien éclairée, puis prenez une photo. Notre système analysera automatiquement le contenu."
    },
    {
      question: "Comment commander des médicaments ?",
      answer: "Vous pouvez commander des médicaments en les ajoutant à votre panier depuis la page de recherche ou la page détaillée du produit. Une fois dans votre panier, suivez les étapes pour finaliser votre commande."
    },
    {
      question: "Comment suivre mes traitements ?",
      answer: "Dans la section 'Mes Traitements', vous pouvez ajouter vos médicaments, définir les horaires de prise et recevoir des rappels. Vous pouvez également suivre votre historique de prise de médicaments."
    },
    {
      question: "Comment configurer les notifications ?",
      answer: "Allez dans votre profil, puis dans 'Notifications'. Vous pourrez y activer ou désactiver différents types de notifications selon vos préférences."
    },
    {
      question: "Est-ce que mes données médicales sont sécurisées ?",
      answer: "Oui, nous prenons très au sérieux la sécurité de vos données. Toutes les informations médicales sont cryptées et stockées selon les normes de sécurité les plus strictes."
    },
    {
      question: "Comment contacter le support client ?",
      answer: "Vous pouvez contacter notre équipe de support via l'email support@medifinder.com ou par téléphone au +123 456 789, du lundi au vendredi de 9h à 18h."
    },
    {
      question: "Comment modifier mes informations personnelles ?",
      answer: "Accédez à votre profil en cliquant sur votre photo de profil, puis sur 'Modifier le profil'. Vous pourrez y mettre à jour toutes vos informations personnelles."
    }
  ];

  return (
    <div className="h-screen flex flex-col">
      <HeaderBar title="FAQ" showBackButton className="fixed top-0 left-0 right-0 z-30" />
      
      <div className="px-4 pt-16 pb-20 flex-1 overflow-auto">
        <div className="bg-white rounded-lg shadow-sm p-1">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50 text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-3 pt-1 text-gray-600">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
      
      <NavBar />
    </div>
  );
};
