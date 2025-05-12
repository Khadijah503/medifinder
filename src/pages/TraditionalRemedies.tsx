import React, { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { traditionalRemedies } from "@/data/mockData";
import { TraditionalRemedy } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Leaf, BookOpen, Thermometer, Sun, Droplet, Bandage, Brain, LucideIcon, Pill, Stethoscope, LucideHeartPulse } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Define remedy categories
const categoryGroups = {
  "Problèmes cutanés": ["Acné", "Coups de soleil", "Irritations cutanées", "Plaies superficielles", "Psoriasis léger", "Brûlures légères"],
  "Troubles digestifs": ["Ballonnements", "Constipation", "Indigestion", "Nausées", "Troubles digestifs"],
  "Affections respiratoires": ["Rhume", "Toux", "Maux de gorge", "Infections respiratoires"],
  "Inflammations et douleurs": ["Inflammations", "Maux de tête", "Fatigue", "Légère fièvre"],
  "Brûlures et plaies": ["Brûlures", "Brûlures légères", "Plaies"]
};

// Map icons to categories
const categoryIcons = {
  "Problèmes cutanés": <Droplet className="h-5 w-5 text-blue-500" />,
  "Troubles digestifs": <Pill className="h-5 w-5 text-green-500" />,
  "Affections respiratoires": <Stethoscope className="h-5 w-5 text-purple-500" />,
  "Inflammations et douleurs": <Brain className="h-5 w-5 text-orange-500" />,
  "Brûlures et plaies": <Bandage className="h-5 w-5 text-red-500" />
};

// Map icons to specific conditions
const conditionIcons = {
  "Acné": <Droplet className="h-4 w-4 text-blue-400" />,
  "Coups de soleil": <Sun className="h-4 w-4 text-orange-400" />,
  "Irritations cutanées": <Droplet className="h-4 w-4 text-pink-400" />,
  "Plaies": <Bandage className="h-4 w-4 text-red-400" />,
  "Maux de tête": <Brain className="h-4 w-4 text-purple-400" />,
  "Fièvre": <Thermometer className="h-4 w-4 text-red-400" />,
  "Toux": <Stethoscope className="h-4 w-4 text-blue-500" />,
  "Rhume": <Stethoscope className="h-4 w-4 text-blue-400" />,
  "Troubles digestifs": <Pill className="h-4 w-4 text-green-400" />
};

// Extract all unique conditions
const allConditions = Array.from(
  new Set(
    traditionalRemedies.flatMap(remedy => remedy.conditions)
  )
).sort();

// Create image URLs for remedies (using Unsplash placeholders)
const remedyImages = {
  "Neverdie": "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  "Miel naturel": "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  "Tisane de Kinkeliba": "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  "Cataplasme d'Aloe Vera": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
  "Infusion de Gingembre": "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
};

const TraditionalRemedies = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRemedy, setSelectedRemedy] = useState<TraditionalRemedy | null>(null);
  const [filteredRemedies, setFilteredRemedies] = useState(traditionalRemedies);
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  useEffect(() => {
    let filtered = traditionalRemedies;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(remedy => 
        remedy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        remedy.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        remedy.conditions.some(condition => 
          condition.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    // Filter by condition
    if (selectedCondition !== "all") {
      filtered = filtered.filter(remedy =>
        remedy.conditions.includes(selectedCondition)
      );
    }
    
    // Filter by category
    if (selectedCategory !== "all") {
      const conditionsInCategory = categoryGroups[selectedCategory as keyof typeof categoryGroups] || [];
      filtered = filtered.filter(remedy =>
        remedy.conditions.some(condition => conditionsInCategory.includes(condition))
      );
    }
    
    setFilteredRemedies(filtered);
  }, [searchTerm, selectedCondition, selectedCategory]);

  // Get the image for a remedy
  const getRemedyImage = (remedy: TraditionalRemedy) => {
    return remedyImages[remedy.name as keyof typeof remedyImages] || "/placeholder.svg";
  };

  // Get icon for condition
  const getConditionIcon = (condition: string) => {
    return conditionIcons[condition as keyof typeof conditionIcons] || <Leaf className="h-4 w-4 text-green-500" />;
  };

  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Médecine Traditionnelle</h1>
          
          {/* Search and filter */}
          <div className="flex flex-col md:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher un remède ou un symptôme..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2 whitespace-nowrap">
              <Filter className="h-4 w-4" />
              Filtrer
            </Button>
          </div>

          {/* Categories and conditions */}
          {!selectedRemedy && (
            <div className="mb-6">
              <Tabs defaultValue="all" value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
                <div className="overflow-x-auto">
                  <TabsList className="inline-flex h-auto p-1 w-auto">
                    <TabsTrigger value="all" className="px-3 py-1.5 text-sm">
                      Toutes les catégories
                    </TabsTrigger>
                    {Object.keys(categoryGroups).map(category => (
                      <TabsTrigger 
                        key={category} 
                        value={category} 
                        className="px-3 py-1.5 text-sm whitespace-nowrap flex items-center gap-1"
                      >
                        {categoryIcons[category as keyof typeof categoryIcons]}
                        {category}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
              </Tabs>

              {selectedCategory !== "all" && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-2 text-gray-500">Filtrer par condition:</h3>
                  <div className="flex flex-wrap gap-2">
                    {categoryGroups[selectedCategory as keyof typeof categoryGroups]?.map(condition => (
                      <Badge 
                        key={condition}
                        variant={selectedCondition === condition ? "default" : "outline"} 
                        className="cursor-pointer hover:bg-gray-100 flex items-center gap-1"
                        onClick={() => setSelectedCondition(selectedCondition === condition ? "all" : condition)}
                      >
                        {getConditionIcon(condition)}
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {selectedRemedy ? (
            <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
              {/* Header with back button */}
              <div className="bg-medifinder-light p-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-medifinder-dark">{selectedRemedy.name}</h2>
                <Button 
                  variant="ghost" 
                  onClick={() => setSelectedRemedy(null)}
                  className="text-medifinder-dark hover:bg-medifinder-accent hover:text-white"
                >
                  Retour
                </Button>
              </div>
              
              <div className="p-6">
                {/* Image */}
                <div className="h-56 bg-gray-100 flex items-center justify-center mb-6 rounded-md overflow-hidden">
                  <img 
                    src={getRemedyImage(selectedRemedy)} 
                    alt={selectedRemedy.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Category and conditions */}
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2">Catégorie: {selectedRemedy.category}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedRemedy.conditions.map((condition, index) => (
                      <Badge key={index} variant="outline" className="bg-medifinder-light flex items-center gap-1">
                        {getConditionIcon(condition)}
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {/* Description */}
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2">Description</h3>
                  <p>{selectedRemedy.description}</p>
                </div>
                
                {/* Accordion sections */}
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="ingredients">
                    <AccordionTrigger className="text-medifinder-dark">Ingrédients</AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc pl-5 space-y-1">
                        {selectedRemedy.ingredients.map((ingredient, index) => (
                          <li key={index}>{ingredient}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="preparation">
                    <AccordionTrigger className="text-medifinder-dark">Préparation</AccordionTrigger>
                    <AccordionContent>
                      <p>{selectedRemedy.preparation}</p>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="usage">
                    <AccordionTrigger className="text-medifinder-dark">Utilisation</AccordionTrigger>
                    <AccordionContent>
                      <p>{selectedRemedy.usage}</p>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="benefits">
                    <AccordionTrigger className="text-medifinder-dark">Bienfaits</AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc pl-5 space-y-1">
                        {selectedRemedy.benefits.map((benefit, index) => (
                          <li key={index}>{benefit}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                
                {/* Warning disclaimer */}
                <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                  <p className="text-sm text-yellow-800">
                    <strong>Note importante:</strong> Ces informations sont fournies à titre éducatif uniquement.
                    Consultez toujours un professionnel de santé avant d'utiliser des remèdes traditionnels,
                    surtout en cas de condition médicale préexistante ou en association avec des médicaments.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRemedies.map((remedy) => (
                <Card key={remedy.id} className="overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]" onClick={() => setSelectedRemedy(remedy)}>
                  <div className="h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img 
                      src={getRemedyImage(remedy)} 
                      alt={remedy.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">{remedy.name}</h3>
                      <Leaf className="h-5 w-5 text-medifinder-primary" />
                    </div>
                    
                    <p className="text-sm text-gray-500 mb-2">{remedy.category}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {remedy.conditions.slice(0, 3).map((condition, index) => (
                        <Badge key={index} variant="outline" className="text-xs bg-medifinder-light flex items-center gap-1">
                          {getConditionIcon(condition)}
                          {condition}
                        </Badge>
                      ))}
                      {remedy.conditions.length > 3 && (
                        <Badge variant="outline" className="text-xs bg-gray-100">
                          +{remedy.conditions.length - 3}
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-sm mb-4 line-clamp-2">{remedy.description}</p>
                    
                    <Button 
                      className="w-full bg-medifinder-primary hover:bg-medifinder-accent text-white flex items-center justify-center gap-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRemedy(remedy);
                      }}
                    >
                      <BookOpen className="h-4 w-4" />
                      Voir la préparation
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {filteredRemedies.length === 0 && !selectedRemedy && (
            <div className="text-center p-10">
              <p className="text-gray-500">Aucun remède trouvé pour cette recherche.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default TraditionalRemedies;
