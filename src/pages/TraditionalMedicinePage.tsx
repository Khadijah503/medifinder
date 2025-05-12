
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Droplet, Heart, Search, Flower, ChevronRight, Apple, CupSoda } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

// Types pour nos remèdes traditionnels
interface TraditionalRemedy {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  preparation: string;
  usage: string;
  image: string;
  categories: string[];
  ailments: string[];
}

// Liste des remèdes traditionnels
const traditionalRemedies: TraditionalRemedy[] = [
  {
    id: '1',
    name: 'Miel de Forêt',
    description: 'Miel naturel de la forêt sénégalaise, riche en nutriments et antioxydants',
    benefits: ['Antiseptique naturel', 'Renforce le système immunitaire', 'Apaise la gorge', 'Combat la toux'],
    preparation: 'Peut être consommé directement ou mélangé avec de l\'eau chaude et du citron pour soulager les maux de gorge',
    usage: 'Prendre une cuillère à café 2-3 fois par jour, particulièrement efficace contre les rhumes et maux de gorge',
    image: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?q=80&w=800&auto=format&fit=crop',
    categories: ['Anti-inflammatoire', 'Immunité'],
    ailments: ['Toux', 'Maux de gorge', 'Fatigue']
  },
  {
    id: '2',
    name: 'Bissap (Fleurs d\'Hibiscus)',
    description: 'Tisane rafraîchissante faite à partir de fleurs séchées d\'hibiscus',
    benefits: ['Riche en vitamine C', 'Propriétés diurétiques', 'Régule la pression artérielle', 'Rafraîchissant'],
    preparation: 'Faire bouillir les fleurs séchées dans l\'eau pendant 10-15 minutes, filtrer, puis ajouter du sucre ou du miel à volonté',
    usage: 'Boire frais comme boisson rafraîchissante ou chaud comme tisane, 1-2 verres par jour',
    image: 'https://images.unsplash.com/photo-1576096754120-7a21eb87757e?q=80&w=800&auto=format&fit=crop',
    categories: ['Cardiovasculaire', 'Digestif'],
    ailments: ['Hypertension', 'Constipation', 'Déshydratation']
  },
  {
    id: '3',
    name: 'Neverdie (Moringa)',
    description: 'Feuilles de Moringa oleifera, aussi connues sous le nom de "l\'arbre de vie"',
    benefits: ['Très riche en vitamines et minéraux', 'Puissant antioxydant', 'Anti-inflammatoire', 'Énergisant naturel'],
    preparation: 'Les feuilles peuvent être séchées et réduites en poudre pour être ajoutées aux repas, ou infusées dans l\'eau chaude comme une tisane',
    usage: 'Prendre une cuillère de poudre dans les repas ou boire une tasse d\'infusion par jour',
    image: 'https://images.unsplash.com/photo-1515672306972-c6ac8dc941ca?q=80&w=800&auto=format&fit=crop',
    categories: ['Super-aliment', 'Immunité', 'Anti-inflammatoire'],
    ailments: ['Fatigue', 'Carences nutritionnelles', 'Inflammation']
  },
  {
    id: '4',
    name: 'Gingembre',
    description: 'Racine utilisée pour ses propriétés médicinales depuis des millénaires',
    benefits: ['Anti-nauséeux', 'Anti-inflammatoire', 'Stimule la digestion', 'Réchauffant'],
    preparation: 'Râper du gingembre frais et l\'infuser dans de l\'eau bouillante pendant 10 minutes, ajouter du miel et du citron selon le goût',
    usage: 'Boire une tasse d\'infusion 2-3 fois par jour, particulièrement efficace contre les nausées et les troubles digestifs',
    image: 'https://images.unsplash.com/photo-1573246123716-6b1782bfc499?q=80&w=800&auto=format&fit=crop',
    categories: ['Digestif', 'Anti-inflammatoire'],
    ailments: ['Nausées', 'Digestion difficile', 'Maux d\'estomac']
  },
  {
    id: '5',
    name: 'Citron et Miel',
    description: 'Remède traditionnel combinant les bienfaits du citron et du miel',
    benefits: ['Riche en vitamine C', 'Antiseptique', 'Apaisant pour la gorge', 'Booste l\'immunité'],
    preparation: 'Mélanger le jus d\'un demi-citron avec une cuillère à soupe de miel dans une tasse d\'eau chaude',
    usage: 'Boire une tasse le matin à jeun ou au premier signe de rhume ou mal de gorge',
    image: 'https://images.unsplash.com/photo-1582499571609-31cc72800803?q=80&w=800&auto=format&fit=crop',
    categories: ['Immunité', 'Anti-inflammatoire'],
    ailments: ['Rhume', 'Maux de gorge', 'Fatigue saisonnière']
  },
  {
    id: '6',
    name: 'Bouye (Fruit du Baobab)',
    description: 'Pulpe du fruit du baobab, extrêmement riche en vitamine C et calcium',
    benefits: ['Fortifiant osseux', 'Soutien du système immunitaire', 'Favorise la digestion', 'Énergie'],
    preparation: 'Mélanger la poudre de bouye avec de l\'eau et laisser reposer pour obtenir une boisson rafraîchissante',
    usage: 'Consommer comme boisson ou en poudre ajoutée aux aliments, idéal pour les enfants et les femmes enceintes',
    image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?q=80&w=800&auto=format&fit=crop',
    categories: ['Super-aliment', 'Digestif'],
    ailments: ['Carences en calcium', 'Fatigue', 'Constipation']
  },
  {
    id: '7',
    name: 'Tisane de Menthe',
    description: 'Infusion de feuilles de menthe fraîches ou séchées',
    benefits: ['Digestive', 'Soulage les maux de tête', 'Rafraîchissante', 'Calme les ballonnements'],
    preparation: 'Infuser une poignée de feuilles de menthe fraîches dans de l\'eau chaude pendant 5-10 minutes, filtrer',
    usage: 'Boire une tasse après les repas pour faciliter la digestion ou pour soulager les maux de tête',
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800&auto=format&fit=crop',
    categories: ['Digestif', 'Anti-douleur'],
    ailments: ['Ballonnements', 'Maux de tête', 'Mauvaise haleine']
  }
];

// Liste des catégories
const categories = [
  { name: 'Tout', icon: Leaf },
  { name: 'Digestif', icon: CupSoda },
  { name: 'Anti-inflammatoire', icon: Droplet },
  { name: 'Immunité', icon: Heart },
  { name: 'Super-aliment', icon: Apple },
  { name: 'Cardiovasculaire', icon: Heart },
];

// Liste des maux courants
const commonAilments = [
  'Maux de tête',
  'Ballonnements',
  'Toux',
  'Rhume',
  'Fatigue',
  'Nausées',
  'Maux de gorge',
  'Constipation',
  'Hypertension',
  'Inflammation'
];

const TraditionalMedicinePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tout');

  // Filtrer les remèdes selon la recherche et la catégorie
  const filteredRemedies = traditionalRemedies.filter(remedy => {
    const matchesSearch = 
      remedy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      remedy.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      remedy.ailments.some(ailment => ailment.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'Tout' || remedy.categories.includes(selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pb-24">
      <HeaderBar 
        title="Médecine Traditionnelle" 
        showBackButton={true}
        showSearch={true}
        showAvatar={true}
      />

      {/* Bannière */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white p-5 rounded-b-3xl shadow">
        <h1 className="text-2xl font-bold mb-2">Remèdes Traditionnels</h1>
        <p className="text-sm mb-4 opacity-90">Découvrez les secrets de la médecine traditionnelle africaine</p>
        
        <div className="relative mb-2">
          <Input
            type="text"
            placeholder="Rechercher un remède ou un symptôme..."
            className="w-full bg-white text-gray-800 px-5 py-3 rounded-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search size={20} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Catégories en scroll horizontal */}
      <div className="px-4 mt-4">
        <div className="overflow-x-auto hide-scrollbar pb-2">
          <div className="flex space-x-2 min-w-max">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.name;
              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center space-x-2 py-2 px-4 rounded-full text-sm whitespace-nowrap ${
                    isActive
                      ? "bg-green-600 text-white"
                      : "bg-green-50 text-green-700"
                  }`}
                >
                  <Icon size={16} />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Maux courants */}
      <div className="px-4 mt-4">
        <h3 className="font-medium text-gray-600 mb-2">Maux courants</h3>
        <div className="flex flex-wrap gap-2">
          {commonAilments.map(ailment => (
            <Badge
              key={ailment}
              variant="outline"
              className="bg-green-50 text-green-700 hover:bg-green-100 cursor-pointer"
              onClick={() => setSearchQuery(ailment)}
            >
              {ailment}
            </Badge>
          ))}
        </div>
      </div>

      {/* Liste des remèdes */}
      <div className="px-4 mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg">Remèdes Traditionnels</h2>
          <Link to="/traditional-medicine/all" className="text-green-600 text-sm font-medium flex items-center">
            Voir tout <ChevronRight size={16} />
          </Link>
        </div>

        {filteredRemedies.length === 0 ? (
          <div className="text-center py-8">
            <Flower className="mx-auto mb-3 text-gray-400" size={40} />
            <p className="text-gray-500">Aucun remède trouvé pour "{searchQuery}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredRemedies.map(remedy => (
              <Link key={remedy.id} to={`/traditional-medicine/${remedy.id}`}>
                <Card className="overflow-hidden hover:shadow-md transition-all">
                  <div className="flex h-32">
                    <div className="h-full w-1/3 flex-shrink-0">
                      <img 
                        src={remedy.image} 
                        alt={remedy.name} 
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <CardContent className="p-3 flex-1">
                      <div className="flex flex-wrap gap-1 mb-1">
                        {remedy.categories.slice(0, 2).map(category => (
                          <Badge key={category} className="bg-green-100 text-green-700 text-[10px]">
                            {category}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="font-medium mb-1">{remedy.name}</h3>
                      <p className="text-xs text-gray-600 line-clamp-2">{remedy.description}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {remedy.ailments.slice(0, 2).map(ailment => (
                          <span key={ailment} className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                            {ailment}
                          </span>
                        ))}
                        {remedy.ailments.length > 2 && (
                          <span className="text-[10px] text-gray-500">+{remedy.ailments.length - 2}</span>
                        )}
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* NavBar en bas */}
      <NavBar />
    </div>
  );
};

export default TraditionalMedicinePage;
