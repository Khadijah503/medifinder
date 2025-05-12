
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import MedifinderLogo from "@/components/MedifinderLogo";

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
      <MedifinderLogo className="mb-6" />
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-medifinder-dark">404</h1>
        <p className="text-xl text-gray-600 mb-6">Oops! Page not found</p>
        <p className="text-sm text-gray-500 mb-8">
          We can't seem to find the page you're looking for.
        </p>
        <Link to="/" className="medifinder-btn inline-block">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
