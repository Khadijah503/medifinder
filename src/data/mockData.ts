
import { Medicine, Pharmacy, TraditionalRemedy, User } from '../types';

// Médicaments mockés
export const medicines: Medicine[] = [
  {
    id: "med1",
    name: "Paracétamol",
    category: "Antalgique",
    description: "Médicament contre la douleur et la fièvre",
    dosage: "1 comprimé toutes les 4 à 6 heures, maximum 4 par jour",
    sideEffects: ["Rares réactions allergiques", "Possible toxicité hépatique à forte dose"],
    requiresPrescription: false,
    price: 1500,
    image: "/placeholder.svg",
    availability: [
      { pharmacyId: "ph1", inStock: true, quantity: 50 },
      { pharmacyId: "ph2", inStock: true, quantity: 20 },
    ]
  },
  {
    id: "med2",
    name: "Amoxicilline",
    category: "Antibiotique",
    description: "Antibiotique à large spectre pour traiter diverses infections bactériennes",
    dosage: "500mg trois fois par jour pendant 7 jours",
    sideEffects: ["Diarrhée", "Nausées", "Réactions allergiques"],
    requiresPrescription: true,
    price: 3500,
    image: "/placeholder.svg",
    availability: [
      { pharmacyId: "ph1", inStock: true, quantity: 15 },
      { pharmacyId: "ph3", inStock: true, quantity: 30 },
    ]
  },
  {
    id: "med3",
    name: "Ibuprofène",
    category: "Anti-inflammatoire",
    description: "Anti-inflammatoire non stéroïdien pour douleurs et inflammation",
    dosage: "200-400mg toutes les 6 à 8 heures selon besoin",
    sideEffects: ["Maux d'estomac", "Risque ulcère", "Maux de tête"],
    requiresPrescription: false,
    price: 2000,
    image: "/placeholder.svg",
    availability: [
      { pharmacyId: "ph2", inStock: true, quantity: 40 },
      { pharmacyId: "ph3", inStock: true, quantity: 25 },
    ]
  },
  {
    id: "med4",
    name: "Ventoline",
    category: "Bronchodilatateur",
    description: "Pour le traitement de l'asthme et autres bronchospasmes",
    dosage: "1-2 inhalations au besoin",
    sideEffects: ["Tremblements", "Nervosité", "Maux de tête"],
    requiresPrescription: true,
    price: 5000,
    image: "/placeholder.svg",
    availability: [
      { pharmacyId: "ph1", inStock: false, quantity: 0 },
      { pharmacyId: "ph3", inStock: true, quantity: 10 },
    ]
  },
  {
    id: "med5",
    name: "Oméprazole",
    category: "Anti-acide",
    description: "Inhibiteur de la pompe à protons, pour reflux et ulcères",
    dosage: "20mg une fois par jour",
    sideEffects: ["Maux de tête", "Douleurs abdominales", "Constipation"],
    requiresPrescription: true,
    price: 4000,
    image: "/placeholder.svg",
    availability: [
      { pharmacyId: "ph2", inStock: true, quantity: 20 },
      { pharmacyId: "ph3", inStock: true, quantity: 15 },
    ]
  }
];

// Pharmacies mockées
export const pharmacies: Pharmacy[] = [
  {
    id: "ph1",
    name: "Pharmacie Centrale",
    address: "25 Avenue de la Libération, Dakar",
    phone: "+221 77 123 4567",
    location: {
      lat: 14.695149,
      lng: -17.447329
    },
    isOpen: true,
    isGuard: false,
    distance: 0.8,
    arrivalTime: 5
  },
  {
    id: "ph2",
    name: "Pharmacie du Marché",
    address: "16 Rue des Commerçants, Dakar",
    phone: "+221 77 234 5678",
    location: {
      lat: 14.698762,
      lng: -17.443210
    },
    isOpen: true,
    isGuard: true,
    distance: 1.3,
    arrivalTime: 10
  },
  {
    id: "ph3",
    name: "Pharmacie des Mamelles",
    address: "7 Corniche Ouest, Dakar",
    phone: "+221 77 345 6789",
    location: {
      lat: 14.728635,
      lng: -17.509316
    },
    isOpen: false,
    isGuard: false,
    distance: 3.5,
    arrivalTime: 17
  }
];

// Remèdes traditionnels mockés
export const traditionalRemedies: TraditionalRemedy[] = [
  {
    id: "tr1",
    name: "Neverdie",
    category: "Plante médicinale",
    description: "Le Neverdie (Kalanchoe pinnata) est une plante aux propriétés médicinales reconnues en Afrique de l'Ouest pour ses vertus anti-inflammatoires et cicatrisantes.",
    ingredients: ["Feuilles de Neverdie"],
    preparation: "Laver soigneusement les feuilles, les écraser pour en extraire le jus ou les faire bouillir dans l'eau pendant 10-15 minutes.",
    usage: "Pour usage externe: appliquer directement sur les blessures. Pour usage interne: boire l'infusion une fois par jour.",
    benefits: ["Anti-inflammatoire naturel", "Cicatrisation des plaies", "Traitement des infections respiratoires", "Soulagement des maux de tête"],
    conditions: ["Plaies", "Infections respiratoires", "Maux de tête", "Inflammations"],
    image: "/placeholder.svg"
  },
  {
    id: "tr2",
    name: "Miel naturel",
    category: "Produit naturel",
    description: "Le miel est reconnu pour ses propriétés antiseptiques, anti-inflammatoires et apaisantes. Il est utilisé dans de nombreuses préparations traditionnelles.",
    ingredients: ["Miel pur"],
    preparation: "Utiliser du miel pur de qualité, idéalement issu d'apiculteurs locaux.",
    usage: "Consommer une cuillère à café 1-3 fois par jour pour les maux de gorge. Pour les plaies, appliquer directement sur la peau.",
    benefits: ["Antiseptique naturel", "Apaisant pour la gorge", "Boost immunitaire", "Cicatrisant"],
    conditions: ["Maux de gorge", "Toux", "Plaies superficielles", "Brûlures légères", "Troubles digestifs"],
    image: "/placeholder.svg"
  },
  {
    id: "tr3",
    name: "Tisane de Kinkeliba",
    category: "Tisane",
    description: "Le Kinkeliba (Combretum micranthum) est une plante très populaire en Afrique de l'Ouest, connue pour ses propriétés détoxifiantes et digestives.",
    ingredients: ["Feuilles séchées de Kinkeliba"],
    preparation: "Faire infuser 2-3 cuillères à soupe de feuilles séchées dans 1 litre d'eau bouillante pendant 15 minutes. Filtrer avant consommation.",
    usage: "Boire 2-3 tasses par jour, de préférence après les repas.",
    benefits: ["Détoxifiant", "Digestif", "Diurétique", "Fortifiant"],
    conditions: ["Troubles digestifs", "Constipation", "Fatigue", "Légère fièvre"],
    image: "/placeholder.svg"
  },
  {
    id: "tr4",
    name: "Cataplasme d'Aloe Vera",
    category: "Plante médicinale",
    description: "L'Aloe Vera est utilisé depuis des millénaires pour ses propriétés hydratantes, apaisantes et cicatrisantes.",
    ingredients: ["Gel frais d'Aloe Vera"],
    preparation: "Couper une feuille d'Aloe Vera, retirer les épines, extraire le gel transparent et l'appliquer directement.",
    usage: "Appliquer directement sur la peau pour les brûlures, irritations ou problèmes cutanés. Renouveler 2-3 fois par jour.",
    benefits: ["Hydratant puissant", "Anti-inflammatoire", "Cicatrisant", "Apaisant"],
    conditions: ["Brûlures", "Coups de soleil", "Irritations cutanées", "Acné", "Psoriasis léger"],
    image: "/placeholder.svg"
  },
  {
    id: "tr5",
    name: "Infusion de Gingembre",
    category: "Tisane",
    description: "Le gingembre est reconnu pour ses propriétés anti-inflammatoires et digestives. Particulièrement efficace contre les nausées et la digestion difficile.",
    ingredients: ["Racine de gingembre frais", "Miel (optionnel)", "Citron (optionnel)"],
    preparation: "Râper ou couper en fines tranches 3-4 cm de gingembre frais. Faire infuser dans de l'eau bouillante pendant 10-15 minutes. Ajouter miel et citron au goût.",
    usage: "Boire chaud, 1-3 tasses par jour selon les besoins.",
    benefits: ["Anti-nauséeux", "Digestif", "Anti-inflammatoire", "Stimulant"],
    conditions: ["Nausées", "Indigestion", "Ballonnements", "Maux de gorge", "Rhume"],
    image: "/placeholder.svg"
  }
];

export const currentUser: User = {
  id: "user1",
  name: "Amadou Diallo",
  email: "amadou.diallo@example.com",
  phone: "+221 77 111 2233",
  address: {
    street: "15 Rue des Flamboyants",
    city: "Dakar",
    postalCode: "10000"
  }
};
