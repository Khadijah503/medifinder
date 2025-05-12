
import React from 'react';
import { Heart, ChevronLeft } from 'lucide-react';
import NavBar from '@/components/NavBar';
import HeaderBar from '@/components/HeaderBar';
import { Link } from 'react-router-dom';

// Dummy data for favorite products
const favoriteProducts = [
  {
    id: '1',
    name: 'Panadol',
    price: 9.99,
    image: 'https://placehold.co/200x200/e0f7fa/10B981?text=Panadol',
    type: 'Pain Relief',
    pharmacyName: 'Pharmacie Centrale',
    distance: '1.2 km'
  },
  {
    id: '2',
    name: 'OBH Combi',
    price: 8.99,
    image: 'https://placehold.co/200x200/e0f7fa/10B981?text=OBH+Combi',
    type: 'Cough Syrup',
    pharmacyName: 'Pharmacie Santé',
    distance: '0.8 km'
  },
  {
    id: '3',
    name: 'Vitamin C',
    price: 12.99,
    image: 'https://placehold.co/200x200/e0f7fa/10B981?text=Vitamin+C',
    type: 'Supplement',
    pharmacyName: 'Pharmacie du Marché',
    distance: '2.0 km'
  },
];

const FavoritesPage: React.FC = () => {
  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      <HeaderBar title="Mes Favoris" showBackButton />
      
      {favoriteProducts.length > 0 ? (
        <div className="px-4 py-4">
          {favoriteProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id}>
              <div className="bg-white rounded-lg shadow-sm mb-3 p-3 flex items-center">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-16 h-16 object-contain rounded-md mr-3" 
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-800">{product.name}</h3>
                      <p className="text-xs text-gray-500">{product.type}</p>
                      <div className="flex items-center mt-1 text-xs text-gray-600">
                        <span className="mr-2">{product.pharmacyName}</span>
                        <span>{product.distance}</span>
                      </div>
                    </div>
                    <div className="text-medifinder-primary font-semibold">
                      €{product.price.toFixed(2)}
                    </div>
                  </div>
                </div>
                <button 
                  className="ml-2 p-2 text-red-500"
                  onClick={(e) => {
                    e.preventDefault();
                    // Handle removing from favorites
                  }}
                >
                  <Heart size={20} fill="currentColor" />
                </button>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 px-4 text-center">
          <Heart size={48} className="text-gray-300 mb-4" />
          <h3 className="text-lg font-medium mb-1">Aucun favori</h3>
          <p className="text-gray-500 text-sm">
            Vous n'avez pas encore ajouté de médicaments à vos favoris
          </p>
          <Link 
            to="/" 
            className="mt-4 px-4 py-2 bg-medifinder-primary text-white rounded-full text-sm"
          >
            Explorer les médicaments
          </Link>
        </div>
      )}
      
      <NavBar />
    </div>
  );
};

export default FavoritesPage;
