
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, Calendar, Package, ShoppingBag, AlertCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

// Simulation des notifications
const notificationsData = [
  {
    id: "notif1",
    type: "reminder",
    title: "Rappel de médicament",
    message: "Heure de prendre votre Amoxicilline (500mg)",
    time: "Il y a 30 minutes",
    read: false
  },
  {
    id: "notif2",
    type: "delivery",
    title: "Livraison en route",
    message: "Votre commande #5623 est en cours de livraison",
    time: "Il y a 2 heures",
    read: false
  },
  {
    id: "notif3",
    type: "order",
    title: "Commande confirmée",
    message: "Votre commande #5623 a été confirmée par la pharmacie",
    time: "Il y a 5 heures",
    read: true
  },
  {
    id: "notif4",
    type: "prescription",
    title: "Ordonnance renouvelée",
    message: "Votre médecin a renouvelé votre ordonnance pour Amlodipine",
    time: "Hier",
    read: true
  },
  {
    id: "notif5",
    type: "stock",
    title: "Médicament disponible",
    message: "Le médicament Ventoline que vous cherchiez est maintenant disponible",
    time: "Il y a 2 jours",
    read: true
  }
];

// Icônes pour chaque type de notification
const notificationIcons: Record<string, React.ReactNode> = {
  reminder: <Calendar className="h-5 w-5 text-orange-500" />,
  delivery: <Package className="h-5 w-5 text-blue-500" />,
  order: <ShoppingBag className="h-5 w-5 text-green-500" />,
  prescription: <AlertCircle className="h-5 w-5 text-purple-500" />,
  stock: <Bell className="h-5 w-5 text-medifinder-primary" />
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(notificationsData);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  return (
    <AppLayout>
      <div className="md:pl-56 pb-20 md:pb-0">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold">Notifications</h1>
              <p className="text-gray-500">
                Vous avez {unreadCount} notification{unreadCount !== 1 ? 's' : ''} non lue{unreadCount !== 1 ? 's' : ''}
              </p>
            </div>
            {unreadCount > 0 && (
              <Button variant="outline" className="flex items-center gap-1" onClick={markAllAsRead}>
                <CheckCheck className="h-4 w-4" />
                <span>Tout marquer comme lu</span>
              </Button>
            )}
          </div>

          <div className="space-y-4">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <Card 
                  key={notification.id} 
                  className={`overflow-hidden transition-colors ${
                    notification.read ? 'bg-white' : 'bg-blue-50'
                  }`}
                >
                  <CardContent className="p-0">
                    <div className="flex p-4">
                      <div className="mr-4">
                        <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                          {notificationIcons[notification.type]}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">
                              {notification.title}
                              {!notification.read && (
                                <Badge className="ml-2 bg-medifinder-primary">Nouveau</Badge>
                              )}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                          </div>
                          <p className="text-xs text-gray-500">{notification.time}</p>
                        </div>
                        {!notification.read && (
                          <div className="flex justify-end mt-2">
                            <Button 
                              variant="ghost" 
                              className="text-xs h-auto py-1"
                              onClick={() => markAsRead(notification.id)}
                            >
                              Marquer comme lu
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="bg-gray-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4">
                  <Bell className="h-8 w-8 text-gray-400" />
                </div>
                <h2 className="text-lg font-bold mb-2">Aucune notification</h2>
                <p className="text-gray-500">Vous n'avez pas de notifications pour le moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Notifications;
