
import React, { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { traditionalRemedies } from "@/data/mockData";
import { TraditionalRemedy } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Leaf, BookOpen, HeadacheFill } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Extraire toutes les conditions uniques (types de maux)
const allConditions = Array.from(
  new Set(
    traditionalRemedies.flatMap(remedy => remedy.conditions)
  )
).sort();

const TraditionalRemedies = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRemedy, setSelectedRemedy] = useState<TraditionalRemedy | null>(null);
  const [filteredRemedies, setFilteredRemedies] = useState(traditionalRemedies);
  const [selectedCondition, setSelectedCondition] = useState("all");
  
  useEffect(() => {
    let filtered = traditionalRemedies;
    
    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(remedy => 
        remedy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        remedy.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        remedy.conditions.some(condition => 
          condition.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    // Filtrer par condition (type de maux)
    if (selectedCondition !== "all") {
      filtered = filtered.filter(remedy =>
        remedy.conditions.includes(selectedCondition)
      );
    }
    
    setFilteredRemedies(filtered);
  }, [searchTerm, selectedCondition]);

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

          {/* Tabs for conditions (types de maux) */}
          {!selectedRemedy && (
            <Tabs defaultValue="all" value={selectedCondition} onValueChange={setSelectedCondition} className="mb-6">
              <div className="overflow-x-auto">
                <TabsList className="inline-flex h-auto p-1 w-auto">
                  <TabsTrigger value="all" className="px-3 py-1.5 text-sm">
                    Tous les remèdes
                  </TabsTrigger>
                  {allConditions.map(condition => (
                    <TabsTrigger 
                      key={condition} 
                      value={condition} 
                      className="px-3 py-1.5 text-sm whitespace-nowrap"
                    >
                      {condition}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
            </Tabs>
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
                <div className="h-56 bg-gray-100 flex items-center justify-center mb-6 rounded-md">
                  <img 
                    src={selectedRemedy.image} 
                    alt={selectedRemedy.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                
                {/* Category and conditions */}
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2">Catégorie: {selectedRemedy.category}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedRemedy.conditions.map((condition, index) => (
                      <Badge key={index} variant="outline" className="bg-medifinder-light">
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
                  <div className="h-40 bg-gray-100 flex items-center justify-center">
                    <img 
                      src={remedy.image} 
                      alt={remedy.name}
                      className="max-h-full max-w-full object-contain"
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
                        <Badge key={index} variant="outline" className="text-xs bg-medifinder-light">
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
