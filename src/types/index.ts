
// Types pour MediFinder

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
  };
  isOpen: boolean;
  isGuard: boolean;
  distance?: number; // en km
  arrivalTime?: number; // en minutes
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  description: string;
  dosage: string;
  sideEffects: string[];
  requiresPrescription: boolean;
  price: number; // en CFA
  image?: string;
  availability?: {
    pharmacyId: string;
    inStock: boolean;
    quantity?: number;
  }[];
}

export interface TraditionalRemedy {
  id: string;
  name: string;
  category: string;
  description: string;
  ingredients: string[];
  preparation: string;
  usage: string;
  benefits: string[];
  conditions: string[]; // conditions traitées
  image?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    postalCode: string;
  };
  prescriptions?: {
    id: string;
    date: Date;
    doctor: string;
    medications: string[];
    imageUrl: string;
  }[];
  orders?: {
    id: string;
    date: Date;
    items: {
      id: string;
      name: string;
      quantity: number;
      price: number;
    }[];
    totalPrice: number;
    status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
    deliveryAddress?: string;
  }[];
}
