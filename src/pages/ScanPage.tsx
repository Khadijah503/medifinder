
import React, { useState, useRef, useEffect } from 'react';
import HeaderBar from '@/components/HeaderBar';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Camera, Image, ArrowLeft, CheckCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ScanPage = () => {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // Fonction pour démarrer la caméra
  const startCamera = async () => {
    try {
      setCameraError(null);
      setIsCameraActive(true);
      
      // Arrêter tous flux de caméra existants
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      // Demander l'accès à la caméra
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }, // Utiliser la caméra arrière si disponible
        audio: false
      });
      
      streamRef.current = stream;
      
      // Afficher le flux vidéo dans l'élément vidéo
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Erreur d'accès à la caméra:", error);
      setIsCameraActive(false);
      setCameraError("Impossible d'accéder à la caméra. Veuillez vérifier les permissions.");
      toast({
        title: "Erreur de caméra",
        description: "Impossible d'accéder à la caméra. Veuillez vérifier les permissions.",
        variant: "destructive"
      });
    }
  };
  
  // Fonction pour prendre une photo
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Définir les dimensions du canvas pour correspondre à la vidéo
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      // Dessiner l'image de la vidéo sur le canvas
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Convertir le canvas en URL de données
        const imageUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageUrl);
        
        // Arrêter la caméra
        stopCamera();
      }
    }
  };
  
  // Fonction pour arrêter la caméra
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };
  
  // Nettoyer les ressources de la caméra lors du démontage du composant
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);
  
  // Fonction pour gérer le téléchargement d'image
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCapturedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Fonction pour traiter l'ordonnance
  const handleProcessPrescription = () => {
    setIsProcessing(true);
    
    // Simuler le traitement
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Ordonnance traitée",
        description: "Votre ordonnance a été analysée avec succès",
      });
      navigate('/prescription-results');
    }, 2000);
  };
  
  // Fonction pour annuler et réinitialiser
  const handleCancel = () => {
    setCapturedImage(null);
    setCameraError(null);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <HeaderBar 
        showBackButton 
        title="Scanner une ordonnance" 
        className="z-30"
      />
      
      <div className="flex-1 flex flex-col p-4 pt-16">
        {!capturedImage ? (
          <>
            {!isCameraActive ? (
              <>
                <div className="bg-white rounded-xl p-5 shadow-sm mb-6">
                  <h2 className="text-lg font-semibold mb-2">Instructions</h2>
                  <ul className="list-disc pl-5 text-sm text-gray-600 space-y-2">
                    <li>Placez votre ordonnance sur une surface plate et bien éclairée</li>
                    <li>Assurez-vous que tous les médicaments sont clairement lisibles</li>
                    <li>Prenez la photo en cadrant toute l'ordonnance</li>
                    <li>Évitez les reflets et les ombres</li>
                  </ul>
                </div>
                
                <div className="flex-1 flex flex-col items-center justify-center gap-6">
                  <div className="relative">
                    <Button 
                      onClick={startCamera} 
                      className="bg-medifinder-primary hover:bg-medifinder-dark h-24 w-24 rounded-full"
                    >
                      <Camera size={40} />
                    </Button>
                  </div>
                  <p className="font-medium">Prendre une photo</p>
                  
                  {cameraError && (
                    <div className="text-center text-red-500 text-sm p-2 bg-red-50 rounded-lg">
                      {cameraError}
                    </div>
                  )}
                  
                  <div className="w-full flex items-center my-4">
                    <div className="flex-grow h-px bg-gray-300"></div>
                    <span className="px-3 text-gray-500 text-sm">OU</span>
                    <div className="flex-grow h-px bg-gray-300"></div>
                  </div>
                  
                  <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => fileInputRef.current?.click()}
                    className="h-16"
                  >
                    <Image size={24} className="mr-2" />
                    Télécharger depuis la galerie
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col">
                <div className="relative flex-1 overflow-hidden rounded-lg bg-black mb-4">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                    style={{ transform: 'scaleX(-1)' }} // Miroir pour la caméra frontale
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="border-4 border-white border-opacity-50 rounded-lg w-4/5 h-4/5"></div>
                  </div>
                </div>
                
                <div className="flex justify-center mb-4">
                  <Button 
                    onClick={capturePhoto}
                    className="bg-medifinder-primary hover:bg-medifinder-dark h-16 w-16 rounded-full"
                  >
                    <Camera size={28} />
                  </Button>
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={stopCamera}
                >
                  <X size={16} className="mr-2" />
                  Annuler
                </Button>
                
                {/* Canvas caché pour la capture d'image */}
                <canvas ref={canvasRef} className="hidden" />
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col h-full">
            <div className="relative mb-4 flex-1">
              <img 
                src={capturedImage} 
                alt="Ordonnance capturée" 
                className="w-full h-full object-contain rounded-lg border"
              />
              <Button 
                variant="outline" 
                size="icon"
                className="absolute top-2 right-2 bg-white rounded-full h-8 w-8 p-0"
                onClick={handleCancel}
              >
                <X size={16} />
              </Button>
            </div>
            
            <div className="space-y-3 mt-auto">
              <Button 
                className="w-full bg-medifinder-primary hover:bg-medifinder-dark"
                onClick={handleProcessPrescription}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Traitement en cours...
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} className="mr-2" />
                    Analyser l'ordonnance
                  </>
                )}
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={handleCancel}
              >
                <ArrowLeft size={16} className="mr-2" />
                Reprendre une photo
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanPage;
