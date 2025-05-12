
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, MapPin, Calendar } from 'lucide-react';
import MedifinderLogo from '@/components/MedifinderLogo';
import { Button } from '@/components/ui/button';

const OnboardingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Bienvenue sur MediFinder",
      description: "Trouvez facilement vos médicaments dans les pharmacies à proximité et gérez vos traitements en un seul endroit.",
      icon: <MedifinderLogo className="h-20 mb-6" />,
      image: "https://images.unsplash.com/photo-1549467925-83dc67796305?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Localisez vos médicaments",
      description: "Vérifiez la disponibilité des médicaments dans les pharmacies autour de vous et comparez les prix.",
      icon: <MapPin size={48} className="text-medifinder-primary mb-6" />,
      image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Scannez vos ordonnances",
      description: "Prenez simplement en photo votre ordonnance et nous vous aidons à trouver tous vos médicaments.",
      icon: <Camera size={48} className="text-medifinder-primary mb-6" />,
      image: "https://images.unsplash.com/photo-1603807008857-ad66b70431aa?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Suivez vos traitements",
      description: "Ne manquez plus jamais une prise de médicament grâce à notre système de rappels personnalisables.",
      icon: <Calendar size={48} className="text-medifinder-primary mb-6" />,
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide(prev => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? prev : prev - 1));
  };

  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <div className="h-screen flex flex-col">
      {/* Slide content */}
      <div className="relative flex-1 overflow-hidden">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 flex flex-col transition-all duration-500 ease-in-out ${
              index === currentSlide 
                ? 'opacity-100 translate-x-0' 
                : index < currentSlide 
                  ? 'opacity-0 -translate-x-full' 
                  : 'opacity-0 translate-x-full'
            }`}
          >
            <div className="h-1/2 bg-gradient-to-b from-medifinder-primary to-medifinder-secondary flex items-center justify-center p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                <img 
                  src={slide.image} 
                  alt={slide.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 flex items-center justify-center">
                {slide.icon}
              </div>
            </div>
            
            <div className="flex-1 px-8 pt-10 pb-6 flex flex-col">
              <h1 className="text-2xl font-bold text-center mb-4">{slide.title}</h1>
              <p className="text-center text-gray-600 mb-8">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation dots */}
      <div className="flex justify-center space-x-2 my-6">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full ${
              index === currentSlide ? 'bg-medifinder-primary' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
      
      {/* Action buttons */}
      <div className="px-8 pb-12">
        {isLastSlide ? (
          <div className="space-y-4">
            <Link to="/login" className="w-full block">
              <Button className="w-full bg-medifinder-primary hover:bg-medifinder-dark">
                Connexion
              </Button>
            </Link>
            
            <Link to="/signup" className="w-full block">
              <Button variant="outline" className="w-full border-medifinder-primary text-medifinder-primary hover:bg-medifinder-light">
                Créer un compte
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex justify-between">
            <Button 
              variant="ghost" 
              onClick={() => setCurrentSlide(slides.length - 1)} 
              className="text-gray-500"
            >
              Passer
            </Button>
            
            <Button 
              onClick={nextSlide}
              className="bg-medifinder-primary hover:bg-medifinder-dark rounded-full w-12 h-12 p-0"
            >
              <ArrowRight size={20} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingPage;
