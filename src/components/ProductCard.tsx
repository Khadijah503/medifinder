
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, FileText, Check, ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  type: string;
  requiresPrescription?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, image, type, requiresPrescription = false }) => {
  return (
    <Link to={`/product/${id}`} className="product-card card-hover block">
      <div className="relative">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-32 object-cover rounded-lg mb-2"
        />
        <button className="absolute top-1 right-1 p-1 text-gray-400 hover:text-red-500">
          <Heart size={18} />
        </button>
        <Badge 
          className={`absolute bottom-1 left-1 text-[10px] px-1 py-0.5 flex items-center gap-0.5 ${
            requiresPrescription 
              ? 'bg-blue-100 text-blue-700 hover:bg-blue-100' 
              : 'bg-green-100 text-green-700 hover:bg-green-100'
          }`}
        >
          {requiresPrescription ? <FileText size={10} /> : <Check size={10} />}
        </Badge>
      </div>
      <div className="mt-2">
        <h3 className="font-medium text-sm text-medifinder-dark">{name}</h3>
        <p className="text-xs text-gray-500">{type}</p>
        <p className="text-medifinder-primary font-semibold mt-1">{price} FCFA</p>
      </div>
    </Link>
  );
};

export default ProductCard;
