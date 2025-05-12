
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, Leaf, MapPin, Calendar, ShoppingCart, FileText, Heart } from 'lucide-react';

const HomePage: React.FC = () => {
  const quickActions = [
    { 
      icon: <Search className="h-6 w-6 text-medifinder-primary" />, 
      label: "Rechercher", 
      path: "/search",
      color: "bg-blue-50" 
    },
    { 
      icon: <Leaf className="h-6 w-6 text-green-600" />, 
      label: "Remèdes naturels", 
      path: "/traditional-medicine",
      color: "bg-green-50" 
    },
    { 
      icon: <MapPin className="h-6 w-6 text-red-500" />, 
      label: "Pharmacies", 
      path: "/pharmacies",
      color: "bg-red-50" 
    },
    { 
      icon: <Calendar className="h-6 w-6 text-purple-500" />, 
      label: "Traitements", 
      path: "/medication-tracker",
      color: "bg-purple-50" 
    },
    { 
      icon: <ShoppingCart className="h-6 w-6 text-orange-500" />, 
      label: "Panier", 
      path: "/cart",
      color: "bg-orange-50" 
    },
    { 
      icon: <FileText className="h-6 w-6 text-teal-500" />, 
      label: "Ordonnances", 
      path: "/prescriptions",
      color: "bg-teal-50" 
    }
  ];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 pt-4">
        {/* Hero section */}
        <div className="relative mb-8 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-medifinder-primary/80 to-medifinder-tertiary/70" />
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2000&auto=format&fit=crop" 
            alt="MediFinder Hero" 
            className="w-full h-48 md:h-64 object-cover mix-blend-overlay"
          />
          <div className="relative p-6 md:p-8 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Bienvenue sur MediFinder</h1>
            <p className="mb-6 max-w-md">Votre santé, notre priorité. Trouvez des médicaments, des remèdes naturels et des conseils santé</p>
            
            <div className="flex gap-4">
              <Button className="bg-white text-medifinder-primary hover:bg-gray-100">
                <Search className="mr-2 h-4 w-4" />
                Rechercher
              </Button>
              <Link to="/traditional-medicine">
                <Button variant="outline" className="border-white text-white hover:bg-white/20">
                  <Leaf className="mr-2 h-4 w-4" />
                  Remèdes naturels
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick access */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Accès rapide</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.path} className="group">
                <Card className="border-0 shadow-sm hover:shadow transition-all h-full">
                  <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                    <div className={`${action.color} p-3 rounded-full mb-3 group-hover:scale-110 transition-transform`}>
                      {action.icon}
                    </div>
                    <span className="text-sm">{action.label}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Sections */}
        <div className="mb-10">
          <Tabs defaultValue="remedies" className="w-full">
            <TabsList className="w-full mb-6 bg-gray-100 p-1 rounded-full">
              <TabsTrigger value="remedies" className="rounded-full data-[state=active]:bg-medifinder-primary data-[state=active]:text-white">
                Remèdes naturels
              </TabsTrigger>
              <TabsTrigger value="medications" className="rounded-full data-[state=active]:bg-medifinder-primary data-[state=active]:text-white">
                Médicaments
              </TabsTrigger>
              <TabsTrigger value="tips" className="rounded-full data-[state=active]:bg-medifinder-primary data-[state=active]:text-white">
                Conseils santé
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="remedies" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Featured Natural Remedies */}
                <Card className="overflow-hidden hover:shadow-md transition-all">
                  <div className="aspect-video relative">
                    <img 
                      src="https://images.unsplash.com/photo-1573246123716-6b1782bfc499?q=80&w=800&auto=format&fit=crop" 
                      alt="Gingembre" 
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <h3 className="text-white font-semibold">Gingembre</h3>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">Racine utilisée pour ses propriétés médicinales depuis des millénaires</p>
                    <Link to="/traditional-medicine/4">
                      <Button variant="outline" size="sm" className="w-full bg-gray-50 border-gray-200 hover:bg-gray-100">
                        Voir le remède
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden hover:shadow-md transition-all">
                  <div className="aspect-video relative">
                    <img 
                      src="https://images.unsplash.com/photo-1515672306972-c6ac8dc941ca?q=80&w=800&auto=format&fit=crop" 
                      alt="Neverdie (Moringa)" 
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <h3 className="text-white font-semibold">Neverdie (Moringa)</h3>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">Feuilles de Moringa oleifera, aussi connues sous le nom de "l'arbre de vie"</p>
                    <Link to="/traditional-medicine/3">
                      <Button variant="outline" size="sm" className="w-full bg-gray-50 border-gray-200 hover:bg-gray-100">
                        Voir le remède
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden hover:shadow-md transition-all lg:block hidden">
                  <div className="aspect-video relative">
                    <img 
                      src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?q=80&w=800&auto=format&fit=crop" 
                      alt="Miel de Forêt" 
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <h3 className="text-white font-semibold">Miel de Forêt</h3>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">Miel naturel de la forêt sénégalaise, riche en nutriments et antioxydants</p>
                    <Link to="/traditional-medicine/1">
                      <Button variant="outline" size="sm" className="w-full bg-gray-50 border-gray-200 hover:bg-gray-100">
                        Voir le remède
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
              
              <div className="text-center">
                <Link to="/traditional-medicine">
                  <Button variant="outline" className="bg-white border-medifinder-primary text-medifinder-primary hover:bg-medifinder-light">
                    Voir tous les remèdes naturels
                    <Leaf className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </TabsContent>
            
            <TabsContent value="medications" className="space-y-4">
              {/* Placeholder for medications */}
              <div className="text-center py-8">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                  <ShoppingCart className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-lg mb-2">Explorez notre catalogue de médicaments</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Trouvez les médicaments dont vous avez besoin parmi notre sélection complète
                </p>
                <Button>Voir les médicaments</Button>
              </div>
            </TabsContent>
            
            <TabsContent value="tips" className="space-y-4">
              {/* Placeholder for health tips */}
              <div className="text-center py-8">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                  <Heart className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-lg mb-2">Conseils santé personnalisés</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Découvrez des conseils de santé adaptés à vos besoins et à votre mode de vie
                </p>
                <Button>Explorer les conseils</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
