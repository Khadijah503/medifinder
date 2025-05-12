
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, BookOpen, Info, Heart } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import ChatBubble from '@/components/ChatBubble';

// Données plus pertinentes pour les conseils de santé
const healthTips = [
  {
    id: '1',
    title: 'Le paracétamol : usage et précautions',
    category: 'Médicaments',
    date: '4 Mai 2025',
    image: 'https://images.unsplash.com/photo-1550572017-4fcdbb59cc32?q=80&w=400&auto=format&fit=crop',
    preview: 'Tout ce que vous devez savoir sur l\'utilisation correcte du paracétamol, la posologie et les effets secondaires.',
    content: `
      Le paracétamol est l'un des médicaments les plus utilisés contre la douleur et la fièvre, mais son utilisation doit être encadrée:
      
      • Ne pas dépasser 3 grammes par jour (6 comprimés de 500mg)
      • Espacer les prises de 4 à 6 heures
      • Ne pas consommer d'alcool pendant le traitement
      • Éviter de prendre plusieurs médicaments contenant du paracétamol simultanément
      • Consulter un médecin si les symptômes persistent après 3 jours
      • Particulièrement déconseillé en cas de problèmes hépatiques
    `
  },
  {
    id: '2',
    title: 'Comment bien conserver vos médicaments',
    category: 'Pratique',
    date: '3 Mai 2025',
    image: 'https://images.unsplash.com/photo-1626716493137-b5eda29f033d?q=80&w=400&auto=format&fit=crop',
    preview: 'Conseils pour garantir l\'efficacité et la sécurité de vos médicaments à la maison.',
    content: `
      Pour maintenir l'efficacité et la sécurité de vos médicaments:
      
      • Conservez-les dans un endroit frais et sec, à l'abri de la lumière
      • La salle de bain n'est pas recommandée (trop d'humidité)
      • Respectez les conditions particulières (réfrigérateur, température ambiante)
      • Gardez-les dans leur emballage d'origine avec la notice
      • Vérifiez régulièrement les dates de péremption
      • Tenez-les hors de portée des enfants
      • Ne jetez pas les médicaments périmés à la poubelle ou dans les toilettes
      • Rapportez les médicaments non utilisés à votre pharmacie
    `
  },
  {
    id: '3',
    title: 'Antibiotiques : pourquoi finir son traitement',
    category: 'Traitement',
    date: '2 Mai 2025',
    image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=400&auto=format&fit=crop',
    preview: 'L\'importance de respecter la durée du traitement antibiotique prescrit par votre médecin.',
    content: `
      Pourquoi est-il essentiel de terminer votre traitement antibiotique:
      
      • Arrêter prématurément peut entraîner une réapparition de l'infection
      • Cela contribue au développement de bactéries résistantes
      • La durée prescrite est calculée pour éliminer complètement l'infection
      • Les antibiotiques ne sont efficaces que contre les infections bactériennes, pas virales
      • Ne jamais réutiliser d'anciens antibiotiques ou ceux prescrits à quelqu'un d'autre
      • En cas d'effets indésirables, consultez votre médecin avant d'arrêter le traitement
    `
  },
  {
    id: '4',
    title: 'Interactions médicamenteuses à surveiller',
    category: 'Sécurité',
    date: '1 Mai 2025',
    image: 'https://images.unsplash.com/photo-1603807008857-ad66b70431e2?q=80&w=400&auto=format&fit=crop',
    preview: 'Certains médicaments ne font pas bon ménage ensemble. Découvrez les combinaisons à éviter.',
    content: `
      Les interactions médicamenteuses peuvent être dangereuses:
      
      • Informez toujours votre médecin et pharmacien de tous les médicaments que vous prenez
      • Les anticoagulants peuvent interagir avec de nombreux médicaments et augmenter le risque de saignement
      • L'alcool peut amplifier l'effet sédatif de certains médicaments
      • Certains antibiotiques interagissent avec les contraceptifs oraux
      • Le millepertuis (plante) peut réduire l'efficacité de nombreux médicaments
      • Le pamplemousse peut affecter le métabolisme de certains médicaments
      
      N'hésitez pas à demander conseil à votre pharmacien avant toute prise simultanée de médicaments.
    `
  }
];

const HealthTipsPage = () => {
  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      <HeaderBar title="Conseils Santé" showBackButton className="fixed top-0 left-0 right-0 z-30" />

      <div className="px-4 py-4 mt-14">
        <h2 className="text-lg font-semibold mb-3 flex items-center">
          <Calendar size={18} className="mr-2 text-medifinder-primary" />
          Conseils du jour
        </h2>
        
        {healthTips.map(tip => (
          <div key={tip.id} className="mb-5 bg-white rounded-lg shadow-sm overflow-hidden">
            <Link to={`/health-tips/${tip.id}`}>
              <img 
                src={tip.image} 
                alt={tip.title} 
                className="w-full h-40 object-cover"
              />
            </Link>
            <div className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-medium bg-medifinder-secondary text-medifinder-primary px-2 py-0.5 rounded-full">
                    {tip.category}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">{tip.date}</span>
                </div>
                <Link to={`/health-tips/${tip.id}`}>
                  <button 
                    className="bg-medifinder-secondary text-medifinder-primary rounded-full p-1"
                  >
                    <BookOpen size={16} />
                  </button>
                </Link>
              </div>
              
              <Link to={`/health-tips/${tip.id}`}>
                <h3 className="font-semibold mt-2">{tip.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{tip.preview}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <NavBar />
      <ChatBubble />
    </div>
  );
};

export default HealthTipsPage;
