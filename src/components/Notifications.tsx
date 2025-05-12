import React from 'react';
import { Bell, ShoppingBag, Calendar, FileText, Heart, Pill, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'reminder' | 'prescription' | 'promotion' | 'info';
}

interface NotificationsProps {
  notifications: Notification[];
  onMarkAllAsRead: () => void;
  onDeleteAll: () => void;
  onNotificationRead: (id: string) => void;
}

const getNotificationIcon = (type: Notification['type']) => {
  switch (type) {
    case 'order':
      return <ShoppingBag className="h-5 w-5" />;
    case 'reminder':
      return <Calendar className="h-5 w-5" />;
    case 'prescription':
      return <FileText className="h-5 w-5" />;
    case 'promotion':
      return <Heart className="h-5 w-5" />;
    default:
      return <Bell className="h-5 w-5" />;
  }
};

const getNotificationColor = (type: Notification['type']) => {
  switch (type) {
    case 'order':
      return 'bg-blue-100 text-blue-600';
    case 'reminder':
      return 'bg-medifinder-light text-medifinder-primary';
    case 'prescription':
      return 'bg-purple-100 text-purple-600';
    case 'promotion':
      return 'bg-orange-100 text-orange-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Votre commande a été expédiée',
    message: 'Votre commande #12345 (Paracétamol 500mg) est en cours de livraison. Livraison estimée: aujourd\'hui',
    time: 'Il y a 5 minutes',
    read: false,
    type: 'order'
  },
  {
    id: '2',
    title: 'Rappel de médicament',
    message: "N'oubliez pas de prendre votre Paracétamol à 14:00",
    time: 'Il y a 1 heure',
    read: false,
    type: 'reminder'
  },
  {
    id: '3',
    title: 'Nouvelle ordonnance',
    message: 'Dr. Diallo a ajouté une nouvelle ordonnance pour Amoxicilline',
    time: 'Hier',
    read: true,
    type: 'prescription'
  },
  {
    id: '4',
    title: 'Promotion spéciale',
    message: '20% de réduction sur les vitamines ce week-end',
    time: 'Il y a 2 jours',
    read: true,
    type: 'promotion'
  },
  {
    id: '5',
    title: 'Stock disponible',
    message: 'Votre médicament Ventoline est maintenant disponible à la Pharmacie Centrale',
    time: 'Il y a 3 jours',
    read: true,
    type: 'info'
  },
  {
    id: '6',
    title: 'Votre commande a été livrée',
    message: 'Votre commande #12344 (Vitamine C) a été livrée avec succès',
    time: 'Il y a 5 jours',
    read: true,
    type: 'order'
  }
];

const Notifications: React.FC<NotificationsProps> = ({ 
  notifications = mockNotifications,
  onMarkAllAsRead,
  onDeleteAll,
  onNotificationRead
}) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const handleAction = (notification: Notification) => {
    onNotificationRead(notification.id);
    
    // Afficher un toast différent selon le type de notification
    switch (notification.type) {
      case 'order':
        toast({
          title: "Suivi de commande",
          description: "Redirection vers le suivi de votre commande"
        });
        navigate('/cart');
        break;
      case 'reminder':
        toast({
          title: "Rappel médicament",
          description: "Redirection vers votre calendrier de traitement"
        });
        navigate('/medication-tracker');
        break;
      case 'prescription':
        toast({
          title: "Ordonnance",
          description: "Redirection vers vos ordonnances"
        });
        navigate('/prescriptions');
        break;
      case 'promotion':
        toast({
          title: "Promotion",
          description: "Redirection vers les offres spéciales"
        });
        navigate('/search');
        break;
      default:
        toast({
          title: "Notification lue",
          description: "Vous avez marqué cette notification comme lue"
        });
    }
  };
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <div className="space-y-4 pb-20">
      {notifications.length > 0 ? (
        <>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <span className="text-sm font-medium text-gray-500">
                {unreadCount} non lu{unreadCount > 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onMarkAllAsRead}
                className="text-xs"
                disabled={unreadCount === 0}
              >
                Tout marquer comme lu
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onDeleteAll}
                className="text-xs text-red-500 hover:text-red-600"
              >
                Supprimer tout
              </Button>
            </div>
          </div>
          
          <div className="space-y-3">
            {notifications.map(notification => (
              <div 
                key={notification.id}
                className={`p-3 rounded-lg border ${notification.read ? 'bg-white' : 'bg-medifinder-light/10'} hover:shadow-md transition-all cursor-pointer`}
                onClick={() => handleAction(notification)}
              >
                <div className="flex flex-col sm:flex-row">
                  <div className={`rounded-full p-2 ${getNotificationColor(notification.type)} mr-3 mb-2 sm:mb-0 self-start`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start flex-wrap gap-1">
                      <h3 className={`font-medium ${notification.read ? '' : 'text-medifinder-primary'} break-words pr-4`}>
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="inline-block w-2 h-2 bg-medifinder-primary rounded-full flex-shrink-0"></span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1 break-words">{notification.message}</p>
                    <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Bell className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="font-medium mb-1">Aucune notification</h3>
          <p className="text-gray-500 text-sm max-w-xs">
            Vous n'avez pas encore de notifications. Elles apparaîtront ici dès qu'il y aura une mise à jour importante.
          </p>
        </div>
      )}
    </div>
  );
};

export default Notifications;
