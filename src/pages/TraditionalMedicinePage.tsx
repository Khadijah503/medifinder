
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Search, Filter, ChevronRight, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';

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

// Catégories de maux
const ailmentCategories = [
  { id: 'skin', name: 'Problèmes cutanés (peau)', icon: '🧴' },
  { id: 'digestive', name: 'Troubles digestifs', icon: '🍽️' },
  { id: 'respiratory', name: 'Affections respiratoires', icon: '🫁' },
  { id: 'inflammation', name: 'Inflammations et douleurs', icon: '🔥' },
  { id: 'wounds', name: 'Brûlures et plaies', icon: '🩹' },
  { id: 'all', name: 'Tous les remèdes', icon: '🌿' },
];

// Classification des maux par catégorie
const ailmentsByCategory = {
  skin: ['Eczéma', 'Acné', 'Psoriasis', 'Démangeaisons', 'Sécheresse cutanée'],
  digestive: ['Ballonnements', 'Constipation', 'Nausées', 'Digestion difficile', 'Maux d\'estomac'],
  respiratory: ['Toux', 'Rhume', 'Maux de gorge', 'Congestion nasale', 'Bronchite'],
  inflammation: ['Douleurs articulaires', 'Inflammations', 'Maux de tête', 'Fièvre'],
  wounds: ['Brûlures légères', 'Coupures', 'Écorchures', 'Piqûres d\'insectes'],
};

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
    ailments: ['Toux', 'Maux de gorge', 'Fatigue', 'Brûlures légères']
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
    ailments: ['Fatigue', 'Carences nutritionnelles', 'Inflammation', 'Eczéma']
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
    ailments: ['Nausées', 'Digestion difficile', 'Maux d\'estomac', 'Inflammation']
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
    ailments: ['Rhume', 'Maux de gorge', 'Fatigue saisonnière', 'Congestion nasale']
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
    ailments: ['Carences en calcium', 'Fatigue', 'Constipation', 'Sécheresse cutanée']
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
    ailments: ['Ballonnements', 'Maux de tête', 'Mauvaise haleine', 'Digestion difficile']
  },
  {
    id: '8',
    name: 'Aloe Vera',
    description: 'Gel frais extrait des feuilles d\'aloe vera',
    benefits: ['Hydratant', 'Cicatrisant', 'Anti-inflammatoire', 'Apaisant'],
    preparation: 'Extraire le gel d\'une feuille d\'aloe vera fraîche et l\'appliquer directement sur la peau',
    usage: 'Appliquer sur les zones touchées 2-3 fois par jour pour les problèmes de peau, brûlures ou irritations',
    image: 'https://images.unsplash.com/photo-1596046416175-09a660513f78?q=80&w=800&auto=format&fit=crop',
    categories: ['Soins de la peau', 'Anti-inflammatoire'],
    ailments: ['Brûlures légères', 'Acné', 'Eczéma', 'Psoriasis', 'Coups de soleil']
  }
];

const TraditionalMedicinePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Filtrer les remèdes selon la recherche et la catégorie
  const getFilteredRemediesByAilments = (category: string) => {
    if (category === 'all') {
      return traditionalRemedies.filter(remedy => 
        remedy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.ailments.some(ailment => ailment.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    const relevantAilments = ailmentsByCategory[category as keyof typeof ailmentsByCategory] || [];
    
    return traditionalRemedies.filter(remedy => {
      const matchesSearch = 
        remedy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.ailments.some(ailment => ailment.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = remedy.ailments.some(ailment => 
        relevantAilments.some(relevantAilment => 
          ailment.toLowerCase().includes(relevantAilment.toLowerCase())
        )
      );
      
      return matchesSearch && (category === 'all' || matchesCategory);
    });
  };

  return (
    <Layout title="Médecine Traditionnelle" showBackButton={true} showSearch={true}>
      <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:pt-8 pb-24">
        {/* Bannière */}
        <div className="relative mb-8 overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-r from-green-700/90 to-green-600/90" />
          <img 
            src="https://images.unsplash.com/photo-1540420828642-fca2c5c18abe?q=80&w=2000&auto=format&fit=crop" 
            alt="Herbs and natural remedies" 
            className="w-full h-48 md:h-64 object-cover mix-blend-overlay"
          />
          <div className="relative p-6 md:p-8 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Remèdes Traditionnels</h1>
            <p className="mb-6 max-w-md">Découvrez les secrets de la médecine traditionnelle africaine pour soulager vos maux naturellement</p>
            
            <div className="relative bg-white/20 backdrop-blur-sm rounded-lg p-1 flex items-center">
              <Input
                type="text"
                placeholder="Rechercher un remède ou un symptôme..."
                className="bg-transparent border-none w-full text-white placeholder:text-white/70 focus-visible:outline-none focus-visible:ring-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search size={18} className="absolute right-3 text-white" />
            </div>
          </div>
        </div>

        {/* Catégories de maux en tabs */}
        <Tabs defaultValue="all" value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Catégories de maux</h2>
            <TabsList className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 bg-transparent">
              {ailmentCategories.map(category => (
                <TabsTrigger 
                  key={category.id} 
                  value={category.id}
                  className="data-[state=active]:bg-medifinder-primary data-[state=active]:text-white"
                >
                  <span className="mr-2">{category.icon}</span>
                  <span className="hidden md:inline">{category.name}</span>
                  <span className="md:hidden">{category.name.split(' ')[0]}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {ailmentCategories.map(category => (
            <TabsContent key={category.id} value={category.id} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getFilteredRemediesByAilments(category.id).length > 0 ? (
                  getFilteredRemediesByAilments(category.id).map(remedy => (
                    <Link key={remedy.id} to={`/traditional-medicine/${remedy.id}`} className="block">
                      <Card className="overflow-hidden h-full transition-all hover:shadow-md">
                        <div className="aspect-video relative">
                          <img 
                            src={remedy.image} 
                            alt={remedy.name} 
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                            <h3 className="text-white font-semibold">{remedy.name}</h3>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <div className="flex flex-wrap gap-1 mb-2">
                            {remedy.categories.slice(0, 2).map(cat => (
                              <Badge key={cat} variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                {cat}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-3">{remedy.description}</p>
                          <div className="flex justify-between items-center">
                            <div className="text-xs text-gray-500">
                              {remedy.ailments.slice(0, 3).join(', ')}
                              {remedy.ailments.length > 3 ? '...' : ''}
                            </div>
                            <Button variant="ghost" size="sm" className="text-green-600 p-0">
                              Voir <ChevronRight size={14} />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))
                ) : (
                  <div className="col-span-full text-center py-10">
                    <Leaf className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <h3 className="text-lg font-medium text-gray-800 mb-1">Aucun remède trouvé</h3>
                    <p className="text-gray-500 mb-4">Aucun remède ne correspond à votre recherche</p>
                    <Button onClick={() => setSearchQuery('')}>
                      Réinitialiser la recherche
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Section populaires */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Remèdes populaires</h2>
            <Button variant="ghost" size="sm" className="text-green-600">
              Voir tout <ChevronRight size={16} />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {traditionalRemedies.slice(0, 4).map(remedy => (
              <Link key={remedy.id} to={`/traditional-medicine/${remedy.id}`}>
                <Card className="overflow-hidden hover:shadow-md transition-all">
                  <div className="aspect-square relative">
                    <img 
                      src={remedy.image} 
                      alt={remedy.name} 
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full p-3">
                      <h3 className="text-white font-medium mb-1">{remedy.name}</h3>
                      <div className="flex flex-wrap gap-1">
                        {remedy.categories.slice(0, 1).map(cat => (
                          <Badge key={cat} className="bg-green-600 text-white text-xs">
                            {cat}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default TraditionalMedicinePage;
