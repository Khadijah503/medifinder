
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to the home page
    navigate('/home');
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4 text-medifinder-primary">Loading MediFinder...</h1>
        <p className="text-gray-600">Please wait while we set up your experience</p>
      </div>
    </div>
  );
};

export default Index;
