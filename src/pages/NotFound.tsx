
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 text-medifinder-primary">404</h1>
        <p className="text-2xl text-gray-700 mb-6">Oups! Page introuvable</p>
        <p className="text-gray-500 max-w-md mx-auto mb-8">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link to="/">
          <Button className="bg-medifinder-primary hover:bg-medifinder-accent">
            Retourner à l'accueil
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
