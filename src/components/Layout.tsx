
import React from 'react';
import { VerticalNavigation } from './VerticalNavigation';
import HeaderBar from '@/components/HeaderBar';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBackButton?: boolean;
  showSearch?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title, 
  showBackButton = false, 
  showSearch = false 
}) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <VerticalNavigation />
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        {title && (
          <HeaderBar 
            title={title} 
            showBackButton={showBackButton} 
            showSearch={showSearch}
            showAvatar={false}
          />
        )}
        <div className="flex-1">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
