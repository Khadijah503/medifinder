
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import { useToast } from '@/hooks/use-toast';

const SignupPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // In a real app, you would handle registration here
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Inscription réussie",
        description: "Votre compte a été créé avec succès",
      });
      navigate('/home');
    }, 1500);
  };
  
  const handleGoogleSignUp = () => {
    setLoading(true);
    
    // Simulate Google sign-up
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Inscription avec Google réussie",
        description: "Votre compte a été créé avec succès",
      });
      navigate('/home');
    }, 1500);
  };
  
  return (
    <div className="h-screen flex flex-col">
      <HeaderBar showBackButton title="S'inscrire" />
      
      <div className="flex-1 px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
            <input
              id="name"
              type="text"
              className="medifinder-input"
              placeholder="Entrez votre nom complet"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <input
                id="email"
                type="email"
                className="medifinder-input"
                placeholder="Entrez votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {email && email.includes('@') && (
                <span className="absolute right-3 top-3 text-medifinder-primary">✓</span>
              )}
            </div>
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className="medifinder-input"
                placeholder="Créez un mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          <div className="flex items-start mt-6">
            <input
              id="terms"
              type="checkbox"
              className="h-4 w-4 text-medifinder-primary rounded border-gray-300 mt-1"
              checked={agreedToTerms}
              onChange={() => setAgreedToTerms(!agreedToTerms)}
              required
            />
            <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
              J'accepte les <Link to="/terms" className="text-medifinder-primary">conditions d'utilisation</Link> et {" "}
              <Link to="/privacy" className="text-medifinder-primary">la politique de confidentialité</Link> de MediFinder
            </label>
          </div>
          
          <button 
            type="submit" 
            className="medifinder-btn w-full mt-6"
            disabled={!agreedToTerms || loading}
          >
            {loading ? "Inscription en cours..." : "S'inscrire"}
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <span>Vous avez déjà un compte? </span>
          <Link to="/login" className="text-medifinder-primary font-medium">Se connecter</Link>
        </div>
        
        <div className="mt-6 flex items-center">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="px-3 text-sm text-gray-500">OU</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>
        
        <div className="mt-6 space-y-3">
          <button 
            className="w-full py-3 px-4 border border-gray-300 rounded-md flex items-center justify-center space-x-2"
            onClick={handleGoogleSignUp}
            disabled={loading}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M21.8055 10.0415H12V14.0415H17.6055C17.2055 16.0415 15.6055 17.4415 12 17.4415C8.8055 17.4415 6.4055 15.0415 6.4055 11.8415C6.4055 8.64146 8.8055 6.24146 12 6.24146C13.3236 6.24146 14.5467 6.72463 15.4673 7.53775L18.4055 4.56146C16.7673 3.00309 14.4673 2.04146 12 2.04146C6.4055 2.04146 2.0055 6.44146 2.0055 11.8415C2.0055 17.2415 6.4055 21.6415 12 21.6415C18.8055 21.6415 22.0055 16.8415 22.0055 12.2415C22.0055 11.6415 21.8055 10.6415 21.8055 10.0415Z" fill="#FFC107"/>
              <path d="M3.15283 7.3455L6.43817 9.7362C7.32739 7.66912 9.48896 6.24146 12.0002 6.24146C13.3238 6.24146 14.5469 6.72463 15.4675 7.53775L18.4057 4.56146C16.7675 3.00309 14.4675 2.04146 12.0002 2.04146C8.09384 2.04146 4.7002 4.23737 3.15283 7.3455Z" fill="#FF3D00"/>
              <path d="M11.9999 21.6414C14.4235 21.6414 16.5999 20.7555 18.2364 19.2838L14.9552 16.5414C13.9299 17.2369 13.0115 17.4414 11.9999 17.4414C8.40519 17.4414 5.82223 16.0532 5.41113 14.0649L1.96875 16.715C3.58447 19.7555 7.02437 21.6414 11.9999 21.6414Z" fill="#4CAF50"/>
              <path d="M21.8055 10.0415H12V14.0415H17.6055C17.4188 14.9901 16.8663 15.8179 16.0905 16.4281L16.0913 16.4273L19.3726 19.1696C19.1484 19.3696 22.0055 17.2415 22.0055 12.2415C22.0055 11.6415 21.8055 10.6415 21.8055 10.0415Z" fill="#1976D2"/>
            </svg>
            <span>S'inscrire avec Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
