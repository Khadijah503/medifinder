
import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, X, Filter, Check, FileText } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import ProductCard from '@/components/ProductCard';
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useLocation, useNavigate } from 'react-router-dom';

// Improved product data with more professional pharmaceutical images
const allProducts = [
  {
    id: '1',
    name: 'Paracétamol',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=200&auto=format&fit=crop',
    type: 'Douleur',
    requiresPrescription: false
  },
  {
    id: '2',
    name: 'Amoxicilline',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=200&auto=format&fit=crop',
    type: 'Antibiotique',
    requiresPrescription: true
  },
  {
    id: '3',
    name: 'Vitamine C',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=200&auto=format&fit=crop',
    type: 'Complément',
    requiresPrescription: false
  },
  {
    id: '4',
    name: 'Ibuprofène',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55112?q=80&w=200&auto=format&fit=crop',
    type: 'Douleur',
    requiresPrescription: false
  },
  {
    id: '5',
    name: 'Oméprazole',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1550572017-9e5a5fe43c69?q=80&w=200&auto=format&fit=crop',
    type: 'Digestion',
    requiresPrescription: true
  },
  {
    id: '6',
    name: 'Multivitamine',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=200&auto=format&fit=crop',
    type: 'Complément',
    requiresPrescription: false
  },
  {
    id: '7',
    name: 'Atorvastatine',
    price: 3800,
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55112?q=80&w=200&auto=format&fit=crop',
    type: 'Cardiologie',
    requiresPrescription: true
  }
];

const categories = [
  'Douleur', 
  'Antibiotique', 
  'Complément', 
  'Digestion',
  'Cardiologie',
  'Dermatologie'
];

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  type?: string;
}

const SearchPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>('cartItems', []);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('');
  const [filters, setFilters] = useState({
    prescriptionOnly: false,
    prescriptionFree: true,
    priceRange: [0, 5000],
    categories: [...categories],
  });
  
  const { toast } = useToast();

  // Apply filters when search query or filters change
  useEffect(() => {
    let results = allProducts;
    
    if (searchQuery) {
      results = results.filter(
        product => product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                   product.type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Filter by active category button
    if (activeCategory) {
      results = results.filter(product => product.type === activeCategory);
    }
    
    // Apply additional filters
    if (filters.prescriptionOnly && !filters.prescriptionFree) {
      results = results.filter(p => p.requiresPrescription);
    } else if (!filters.prescriptionOnly && filters.prescriptionFree) {
      results = results.filter(p => !p.requiresPrescription);
    }
    
    // Filter by category in advanced filters
    if (filters.categories.length < categories.length) {
      results = results.filter(p => filters.categories.includes(p.type));
    }
    
    // Filter by price
    results = results.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );
    
    setFilteredProducts(results);
  }, [searchQuery, activeCategory, filters]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    navigate(`/search${value ? `?q=${encodeURIComponent(value)}` : ''}`);
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(prev => prev === category ? '' : category);
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      return newFilters;
    });
  };

  const handleCategoryToggle = (category: string) => {
    setFilters(prev => {
      const newCategories = prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category];
      
      return { ...prev, categories: newCategories };
    });
  };

  const addToCart = (product: typeof allProducts[0]) => {
    setCartItems(prevItems => {
      // Check if the item is already in the cart
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Increment quantity if already in cart
        return prevItems.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Add new item with quantity 1
        return [...prevItems, { 
          id: product.id, 
          name: product.name, 
          price: product.price, 
          quantity: 1,
          image: product.image,
          type: product.type
        }];
      }
    });

    toast({
      title: "Produit ajouté",
      description: `${product.name} a été ajouté au panier`,
    });
  };

  const resetFilters = () => {
    setFilters({
      prescriptionOnly: false,
      prescriptionFree: true,
      priceRange: [0, 5000],
      categories: [...categories],
    });
    setActiveCategory('');
    setIsFilterOpen(false);
  };

  const showProductDetails = (product: any) => {
    setSelectedProduct(product);
  };

  return (
    <div className="h-screen flex flex-col">
      <HeaderBar showBackButton title="Rechercher" className="fixed top-0 left-0 right-0 z-30" />
      
      <div className="px-4 py-3 flex-1 pt-16 pb-20 overflow-auto">
        <div className="relative mb-4">
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
            <SearchIcon size={18} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Rechercher des médicaments, pharmacies..."
              className="bg-transparent w-full focus:outline-none"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {searchQuery && (
              <button 
                className="ml-2"
                onClick={() => {
                  setSearchQuery('');
                  navigate('/search');
                }}
              >
                <X size={18} className="text-gray-400" />
              </button>
            )}
          </div>
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Filter size={18} className="text-gray-600" />
              </button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Filtres</SheetTitle>
              </SheetHeader>
              <div className="py-4 space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Type de médicament</h3>
                  <div className="flex gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="prescription-free" 
                        checked={filters.prescriptionFree}
                        onCheckedChange={(checked) => 
                          handleFilterChange('prescriptionFree', checked)
                        }
                      />
                      <Label htmlFor="prescription-free">Sans ordonnance</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="prescription-only" 
                        checked={filters.prescriptionOnly}
                        onCheckedChange={(checked) => 
                          handleFilterChange('prescriptionOnly', checked)
                        }
                      />
                      <Label htmlFor="prescription-only">Avec ordonnance</Label>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Catégories</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map(category => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`category-${category}`}
                          checked={filters.categories.includes(category)}
                          onCheckedChange={() => handleCategoryToggle(category)}
                        />
                        <Label htmlFor={`category-${category}`}>{category}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <h3 className="font-medium">Prix (FCFA)</h3>
                    <span>{filters.priceRange[0]} - {filters.priceRange[1]} FCFA</span>
                  </div>
                  <Slider
                    value={filters.priceRange}
                    min={0}
                    max={5000}
                    step={100}
                    onValueChange={(value) => handleFilterChange('priceRange', value)}
                    className="my-6"
                  />
                </div>
                
                <div className="flex justify-between">
                  <Button 
                    variant="outline" 
                    onClick={resetFilters}
                  >
                    Réinitialiser
                  </Button>
                  <Button 
                    className="bg-medifinder-primary hover:bg-medifinder-dark"
                    onClick={() => setIsFilterOpen(false)}
                  >
                    Appliquer
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        
        <div className="flex overflow-x-auto gap-2 pb-2 mb-4">
          {categories.map(category => (
            <Button 
              key={category}
              variant={activeCategory === category ? "default" : "outline"} 
              className={`whitespace-nowrap text-xs ${
                activeCategory === category ? 'bg-medifinder-primary hover:bg-medifinder-dark' : ''
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </Button>
          ))}
        </div>
        
        {filteredProducts.length > 0 ? (
          <>
            <h2 className="text-lg font-semibold mb-3">
              {searchQuery 
                ? `Résultats pour "${searchQuery}"`
                : activeCategory 
                  ? `Catégorie: ${activeCategory}` 
                  : 'Tous les produits'
              }
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {filteredProducts.map(product => (
                <div key={product.id} className="relative">
                  <div onClick={() => showProductDetails(product)}>
                    <ProductCard {...product} />
                  </div>
                  <button 
                    onClick={() => addToCart(product)} 
                    className="absolute bottom-2 right-2 bg-medifinder-primary text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md"
                  >
                    +
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-64">
            <SearchIcon size={48} className="text-gray-300 mb-2" />
            <p className="text-gray-500">Aucun résultat pour "{searchQuery}"</p>
            {activeCategory && (
              <Button 
                variant="ghost" 
                className="mt-4 text-medifinder-primary"
                onClick={() => setActiveCategory('')}
              >
                Effacer le filtre "{activeCategory}"
              </Button>
            )}
          </div>
        )}
      </div>
      
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedProduct?.image && (
              <div className="flex justify-center">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="h-32 object-contain"
                />
              </div>
            )}
            <div>
              <h3 className="font-medium">Description</h3>
              <p className="text-sm text-gray-600">
                {selectedProduct?.description || `${selectedProduct?.name} est un médicament de type ${selectedProduct?.type}.`}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <h3 className="font-medium">Type</h3>
                <p className="text-sm text-gray-600">{selectedProduct?.type}</p>
              </div>
              <div>
                <h3 className="font-medium">Prix</h3>
                <p className="text-sm text-medifinder-primary font-semibold">{selectedProduct?.price} FCFA</p>
              </div>
            </div>
            <div>
              <h3 className="font-medium">Prescription</h3>
              <p className="text-sm text-gray-600">
                {selectedProduct?.requiresPrescription 
                  ? "Nécessite une ordonnance" 
                  : "Vente libre (sans ordonnance)"}
              </p>
            </div>
            <Button 
              className="w-full bg-medifinder-primary hover:bg-medifinder-dark"
              onClick={() => {
                if (selectedProduct) {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }
              }}
            >
              Ajouter au panier
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      <NavBar />
    </div>
  );
};

export default SearchPage;
