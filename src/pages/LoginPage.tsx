
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ChevronLeft } from 'lucide-react';
import MedifinderLogo from '@/components/MedifinderLogo';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Information requise",
        description: "Veuillez remplir tous les champs",
        variant: "destructive",
      });
      return;
    }
    
    setLoading(true);
    
    // Simulate login
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Connexion réussie",
        description: "Bienvenue sur MediFinder",
      });
      navigate('/home');
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    
    // Simulate Google sign-in
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Connexion avec Google réussie",
        description: "Bienvenue sur MediFinder",
      });
      navigate('/home');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center py-4 px-5">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ChevronLeft size={24} />
        </button>
      </div>
      
      {/* Content */}
      <div className="flex-1 px-5 py-8 flex flex-col">
        <div className="mb-8 flex flex-col items-center">
          <MedifinderLogo className="mb-6" />
          <h1 className="text-2xl font-bold text-center mb-2">Bon retour parmi nous!</h1>
          <p className="text-gray-600 text-center">
            Connectez-vous pour retrouver vos médicaments et vos pharmacies préférées
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <input
                id="email"
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-medifinder-primary focus:border-transparent"
                placeholder="Votre adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {email && (
                <span className="absolute right-3 top-3 text-medifinder-primary">✓</span>
              )}
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mot de passe</label>
              <Link to="/forgot-password" className="text-xs text-medifinder-primary font-medium">
                Mot de passe oublié?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-medifinder-primary focus:border-transparent"
                placeholder="Votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-medifinder-primary hover:bg-medifinder-dark py-6"
            disabled={loading}
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
          </Button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Pas encore de compte? {' '}
            <Link to="/signup" className="text-medifinder-primary font-medium">
              S'inscrire
            </Link>
          </p>
        </div>
        
        <div className="mt-8">
          <div className="flex items-center justify-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="px-4 text-gray-500 text-sm">ou continuer avec</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 gap-3">
            <button 
              onClick={handleGoogleSignIn}
              className="bg-white hover:bg-gray-50 border border-gray-300 rounded-lg p-3 flex items-center justify-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M21.8055 10.0415H12V14.0415H17.6055C17.2055 16.0415 15.6055 17.4415 12 17.4415C8.8055 17.4415 6.4055 15.0415 6.4055 11.8415C6.4055 8.64146 8.8055 6.24146 12 6.24146C13.3236 6.24146 14.5467 6.72463 15.4673 7.53775L18.4055 4.56146C16.7673 3.00309 14.4673 2.04146 12 2.04146C6.4055 2.04146 2.0055 6.44146 2.0055 11.8415C2.0055 17.2415 6.4055 21.6415 12 21.6415C18.8055 21.6415 22.0055 16.8415 22.0055 12.2415C22.0055 11.6415 21.8055 10.6415 21.8055 10.0415Z" fill="#FFC107"/>
                <path d="M3.15283 7.3455L6.43817 9.7362C7.32739 7.66912 9.48896 6.24146 12.0002 6.24146C13.3238 6.24146 14.5469 6.72463 15.4675 7.53775L18.4057 4.56146C16.7675 3.00309 14.4675 2.04146 12.0002 2.04146C8.09384 2.04146 4.7002 4.23737 3.15283 7.3455Z" fill="#FF3D00"/>
                <path d="M11.9999 21.6414C14.4235 21.6414 16.5999 20.7555 18.2364 19.2838L14.9552 16.5414C13.9299 17.2369 13.0115 17.4414 11.9999 17.4414C8.40519 17.4414 5.82223 16.0532 5.41113 14.0649L1.96875 16.715C3.58447 19.7555 7.02437 21.6414 11.9999 21.6414Z" fill="#4CAF50"/>
                <path d="M21.8055 10.0415H12V14.0415H17.6055C17.4188 14.9901 16.8663 15.8179 16.0905 16.4281L16.0913 16.4273L19.3726 19.1696C19.1484 19.3696 22.0055 17.2415 22.0055 12.2415C22.0055 11.6415 21.8055 10.6415 21.8055 10.0415Z" fill="#1976D2"/>
              </svg>
              <span>Se connecter avec Google</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
