
import { Link } from 'react-router-dom';
import { MapPin, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface MedicationCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  currency?: string;
  availability: number;
  image?: string;
  distance?: number;
  className?: string;
}

export function MedicationCard({
  id,
  name,
  description,
  price,
  currency = "FCFA",
  availability,
  image,
  distance,
  className
}: MedicationCardProps) {
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    toast({
      title: "Ajouté au panier",
      description: `${name} a été ajouté à votre panier`,
    });
  };

  return (
    <Link to={`/medication/${id}`}>
      <div className={cn("medifinder-card flex", className)}>
        <div className="w-24 h-24 bg-gray-100 flex items-center justify-center p-2">
          {image ? (
            <img src={image} alt={name} className="object-contain h-full" />
          ) : (
            <div className="text-gray-400 text-xl font-semibold">Rx</div>
          )}
        </div>
        <div className="flex-1 p-3">
          <div className="flex justify-between items-start">
            <h3 className="font-medium text-lg line-clamp-1">{name}</h3>
            <span className="font-semibold text-medifinder-primary whitespace-nowrap">
              {price.toLocaleString()} {currency}
            </span>
          </div>
          <p className="text-sm text-gray-500 line-clamp-2 mb-1">{description}</p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center text-sm">
              <span className={cn(
                "inline-block w-2 h-2 rounded-full mr-1",
                availability > 5 ? "bg-green-500" : availability > 0 ? "bg-yellow-500" : "bg-red-500"
              )}></span>
              <span className="text-gray-600">
                {availability > 5 ? "En stock" : availability > 0 ? "Stock limité" : "Rupture de stock"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {distance && (
                <div className="flex items-center text-xs text-gray-500">
                  <MapPin className="h-3 w-3 mr-0.5" />
                  <span>{distance} km</span>
                </div>
              )}
              <button
                onClick={handleAddToCart}
                className="bg-medifinder-primary/10 text-medifinder-primary p-1 rounded-full hover:bg-medifinder-primary/20"
              >
                <ShoppingCart className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
