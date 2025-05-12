import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Leaf, 
  Droplet,
  Thermometer, 
  Heart, 
  CupSoda,
  AlertCircle,
  Clock,
  Utensils,
  ChevronRight,
  ArrowLeft,
  Share2,
  Bookmark,
  Star,
  Check,
  Info
} from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

// Mêmes types et données que dans la page principale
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

// Suggestions basées sur les catégories communes
const getSimilarRemedies = (currentRemedy: TraditionalRemedy, limit = 3) => {
  return traditionalRemedies
    .filter(remedy => 
      remedy.id !== currentRemedy.id && 
      remedy.categories.some(cat => currentRemedy.categories.includes(cat))
    )
    .slice(0, limit);
};

const TraditionalRemedyDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Trouver le remède correspondant à l'ID
  const remedy = traditionalRemedies.find(r => r.id === id);
  
  if (!remedy) {
    return (
      <Layout>
        <div className="min-h-screen flex flex-col items-center justify-center">
          <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
          <h2 className="text-xl font-bold mb-2">Remède non trouvé</h2>
          <p className="text-gray-600 mb-4">Le remède que vous cherchez n'existe pas</p>
          <Button 
            onClick={() => navigate('/traditional-medicine')}
            className="px-4 py-2 bg-medifinder-primary text-white rounded-md"
          >
            Retour aux remèdes
          </Button>
        </div>
      </Layout>
    );
  }
  
  const similarRemedies = getSimilarRemedies(remedy);
  
  return (
    <Layout>
      <div className="max-w-5xl mx-auto pb-24">
        {/* Navigation */}
        <div className="bg-white sticky top-0 z-10 p-4 flex items-center justify-between border-b mb-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
          </Button>
          <div className="flex space-x-2">
            <Button variant="ghost" size="icon">
              <Share2 size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <Bookmark size={20} />
            </Button>
          </div>
        </div>
        
        {/* Image principale */}
        <div className="relative">
          <div className="h-64 md:h-80 w-full relative rounded-2xl overflow-hidden">
            <img 
              src={remedy.image} 
              alt={remedy.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 w-full p-6">
            <div className="flex gap-2 mb-2">
              {remedy.categories.map(category => (
                <Badge key={category} className="bg-green-600 text-white">
                  {category}
                </Badge>
              ))}
            </div>
            <h1 className="text-3xl font-bold text-white">{remedy.name}</h1>
          </div>
        </div>
        
        {/* Description et contenu */}
        <div className="p-4 md:p-6">
          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  className={`w-4 h-4 ${star <= 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} 
                />
              ))}
            </div>
            <span className="text-sm font-medium">4.0</span>
            <span className="text-sm text-gray-500">(124 avis)</span>
          </div>
          
          <p className="text-gray-700 mb-8 leading-relaxed">{remedy.description}</p>
          
          {/* Onglets d'informations */}
          <Tabs defaultValue="benefits" className="w-full mb-8">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="benefits" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">Bienfaits</TabsTrigger>
              <TabsTrigger value="preparation" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">Préparation</TabsTrigger>
              <TabsTrigger value="usage" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">Utilisation</TabsTrigger>
            </TabsList>
            
            <TabsContent value="benefits">
              <Card className="border-0 shadow-lg bg-white">
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {remedy.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="h-4 w-4 text-green-600" />
                        </div>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="preparation">
              <Card className="border-0 shadow-lg bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Utensils className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg mb-2">Comment préparer</h3>
                      <p className="text-gray-700 leading-relaxed">{remedy.preparation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="usage">
              <Card className="border-0 shadow-lg bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CupSoda className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg mb-2">Comment utiliser</h3>
                      <p className="text-gray-700 leading-relaxed">{remedy.usage}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          
          {/* Maux traités */}
          <div className="mb-10">
            <h3 className="font-medium text-lg mb-4">Efficace contre</h3>
            <div className="flex flex-wrap gap-2">
              {remedy.ailments.map(ailment => (
                <Badge key={ailment} variant="outline" className="bg-gray-50 px-3 py-1 text-sm">
                  <Thermometer className="w-3 h-3 mr-1" />
                  {ailment}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Validé par */}
          <div className="mb-10">
            <h3 className="font-medium text-lg mb-4">Validé par</h3>
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-green-100 text-green-600">
                  DR
                </AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-medium">Dr. Amadou Diop</h4>
                <p className="text-sm text-gray-600">Spécialiste en phytothérapie et médecine traditionnelle</p>
                <p className="text-xs text-gray-500 mt-1">Faculté de Médecine de Dakar</p>
              </div>
            </div>
          </div>
          
          {/* Précautions */}
          <div className="mb-10 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <h3 className="font-medium text-yellow-800 mb-2">Précautions</h3>
                <p className="text-sm text-yellow-700">
                  Ces informations sont fournies à titre informatif uniquement et ne remplacent pas un avis médical professionnel. 
                  Consultez un professionnel de santé avant d'utiliser des remèdes traditionnels, particulièrement si vous êtes enceinte, 
                  allaitez, ou suivez un traitement médical.
                </p>
              </div>
            </div>
          </div>
          
          {/* Remèdes similaires */}
          {similarRemedies.length > 0 && (
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-lg">Remèdes similaires</h3>
                <Button variant="ghost" size="sm" className="text-green-600">
                  Voir tout <ChevronRight size={16} />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {similarRemedies.map(similar => (
                  <Link 
                    key={similar.id} 
                    to={`/traditional-medicine/${similar.id}`} 
                    className="block group"
                  >
                    <Card className="overflow-hidden group-hover:shadow-md transition-all">
                      <div className="aspect-video relative">
                        <img 
                          src={similar.image} 
                          alt={similar.name} 
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full p-3">
                          <h4 className="text-white font-medium">{similar.name}</h4>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default TraditionalRemedyDetailPage;
