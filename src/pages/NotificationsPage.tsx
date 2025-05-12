
import React, { useState } from 'react';
import HeaderBar from '@/components/HeaderBar';
import Notifications, { mockNotifications } from '@/components/Notifications';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Badge } from '@/components/ui/badge';
import { Bell } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useLocalStorage('user-notifications', mockNotifications);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('all');
  
  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
    toast({
      title: "Notifications",
      description: "Toutes les notifications ont été marquées comme lues",
    });
  };
  
  const handleDeleteAll = () => {
    setNotifications([]);
    toast({
      title: "Notifications",
      description: "Toutes les notifications ont été supprimées",
    });
  };
  
  const handleNotificationRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  // Filtres par type de notification
  const unreadNotifications = notifications.filter(n => !n.read);
  const orderNotifications = notifications.filter(n => n.type === 'order');
  const reminderNotifications = notifications.filter(n => n.type === 'reminder');
  const prescriptionNotifications = notifications.filter(n => n.type === 'prescription');
  
  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderBar 
        showBackButton 
        title="Notifications" 
        className="z-30"
      >
        {unreadNotifications.length > 0 && (
          <Badge className="bg-medifinder-primary">
            <Bell size={14} className="mr-1" />
            {unreadNotifications.length} nouvelle{unreadNotifications.length > 1 ? 's' : ''}
          </Badge>
        )}
      </HeaderBar>
      
      <div className="px-2 sm:px-4 pt-20">
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
          <div className="max-w-full overflow-x-auto pb-1">
            <TabsList className="grid grid-cols-4 mb-4 min-w-[300px]">
              <TabsTrigger value="all">
                Toutes
                {notifications.length > 0 && (
                  <span className="ml-1 text-xs bg-gray-200 rounded-full h-5 min-w-5 inline-flex items-center justify-center px-1">
                    {notifications.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="order">
                Commandes
                {orderNotifications.length > 0 && (
                  <span className="ml-1 text-xs bg-gray-200 rounded-full h-5 min-w-5 inline-flex items-center justify-center px-1">
                    {orderNotifications.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="reminder">
                Rappels
                {reminderNotifications.length > 0 && (
                  <span className="ml-1 text-xs bg-gray-200 rounded-full h-5 min-w-5 inline-flex items-center justify-center px-1">
                    {reminderNotifications.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="prescription">
                Ordonnances
                {prescriptionNotifications.length > 0 && (
                  <span className="ml-1 text-xs bg-gray-200 rounded-full h-5 min-w-5 inline-flex items-center justify-center px-1">
                    {prescriptionNotifications.length}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="all">
            <Notifications 
              notifications={notifications}
              onMarkAllAsRead={handleMarkAllAsRead}
              onDeleteAll={handleDeleteAll}
              onNotificationRead={handleNotificationRead}
            />
          </TabsContent>
          
          <TabsContent value="order">
            <Notifications 
              notifications={orderNotifications}
              onMarkAllAsRead={handleMarkAllAsRead}
              onDeleteAll={() => {}}
              onNotificationRead={handleNotificationRead}
            />
          </TabsContent>
          
          <TabsContent value="reminder">
            <Notifications 
              notifications={reminderNotifications}
              onMarkAllAsRead={handleMarkAllAsRead}
              onDeleteAll={() => {}}
              onNotificationRead={handleNotificationRead}
            />
          </TabsContent>
          
          <TabsContent value="prescription">
            <Notifications 
              notifications={prescriptionNotifications}
              onMarkAllAsRead={handleMarkAllAsRead}
              onDeleteAll={() => {}}
              onNotificationRead={handleNotificationRead}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default NotificationsPage;
