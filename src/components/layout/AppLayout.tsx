
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Menu, Home, Pill, Flower, MessageCircle, User, Bell, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ChatBot from "../chatbot/ChatBot";

interface AppLayoutProps {
  children: React.ReactNode;
  hideSearch?: boolean;
}

const AppLayout = ({ children, hideSearch = false }: AppLayoutProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden mr-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
            <Link to="/" className="flex items-center">
              <span className="text-xl font-bold text-medifinder-primary">MediFinder</span>
            </Link>
          </div>

          {/* Search bar - show only if not hidden */}
          {!hideSearch && (
            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                <Input 
                  type="text" 
                  placeholder="Rechercher un médicament..."
                  className="pl-8 pr-4 py-1 w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Notifications & User profile */}
          <div className="flex items-center">
            <Link to="/notifications" className="mr-2">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-6 w-6" />
              </Button>
            </Link>
            <Link to="/profile" className="ml-1">
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="h-6 w-6" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden">
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-xl font-bold text-medifinder-primary">Menu</h2>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-xl font-bold">&times;</span>
            </Button>
          </div>
          <nav className="p-4">
            <ul className="space-y-4">
              <li>
                <Link 
                  to="/" 
                  className="flex items-center p-2 hover:bg-gray-100 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Home className="mr-3 h-5 w-5 text-medifinder-primary" />
                  <span>Accueil</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/medicines" 
                  className="flex items-center p-2 hover:bg-gray-100 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Pill className="mr-3 h-5 w-5 text-medifinder-primary" />
                  <span>Médicaments</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/traditional" 
                  className="flex items-center p-2 hover:bg-gray-100 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Flower className="mr-3 h-5 w-5 text-medifinder-primary" />
                  <span>Remèdes Traditionnels</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/treatments" 
                  className="flex items-center p-2 hover:bg-gray-100 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Calendar className="mr-3 h-5 w-5 text-medifinder-primary" />
                  <span>Mes Traitements</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/notifications" 
                  className="flex items-center p-2 hover:bg-gray-100 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Bell className="mr-3 h-5 w-5 text-medifinder-primary" />
                  <span>Notifications</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/profile" 
                  className="flex items-center p-2 hover:bg-gray-100 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="mr-3 h-5 w-5 text-medifinder-primary" />
                  <span>Mon Profil</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Bottom navigation for mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-1px_3px_rgba(0,0,0,0.1)] md:hidden z-20">
        <div className="flex justify-around items-center h-16">
          <Link to="/" className="flex flex-col items-center justify-center w-full h-full">
            <Home className="h-6 w-6 text-medifinder-primary" />
            <span className="text-xs mt-1">Accueil</span>
          </Link>
          <Link to="/medicines" className="flex flex-col items-center justify-center w-full h-full">
            <Pill className="h-6 w-6 text-medifinder-primary" />
            <span className="text-xs mt-1">Médicaments</span>
          </Link>
          <Link to="/traditional" className="flex flex-col items-center justify-center w-full h-full">
            <Flower className="h-6 w-6 text-medifinder-primary" />
            <span className="text-xs mt-1">Traditionnels</span>
          </Link>
          <Link to="/treatments" className="flex flex-col items-center justify-center w-full h-full">
            <Calendar className="h-6 w-6 text-medifinder-primary" />
            <span className="text-xs mt-1">Traitements</span>
          </Link>
        </div>
      </nav>

      {/* Chatbot button */}
      <div className="fixed bottom-20 right-4 z-20 md:bottom-6">
        <Button 
          variant="default" 
          size="icon"
          className="h-12 w-12 rounded-full bg-medifinder-primary shadow-lg hover:bg-medifinder-accent"
          onClick={() => setIsChatOpen(!isChatOpen)}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Chatbot popup */}
      {isChatOpen && (
        <div className="fixed bottom-36 right-4 md:bottom-20 w-80 h-96 bg-white rounded-lg shadow-xl z-20 flex flex-col overflow-hidden">
          <ChatBot onClose={() => setIsChatOpen(false)} />
        </div>
      )}

      {/* Desktop sidebar */}
      <nav className="hidden md:block fixed left-0 top-16 h-full w-56 bg-white border-r p-4">
        <ul className="space-y-6 pt-4">
          <li>
            <Link to="/" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
              <Home className="mr-3 h-5 w-5 text-medifinder-primary" />
              <span>Accueil</span>
            </Link>
          </li>
          <li>
            <Link to="/medicines" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
              <Pill className="mr-3 h-5 w-5 text-medifinder-primary" />
              <span>Médicaments</span>
            </Link>
          </li>
          <li>
            <Link to="/traditional" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
              <Flower className="mr-3 h-5 w-5 text-medifinder-primary" />
              <span>Remèdes Traditionnels</span>
            </Link>
          </li>
          <li>
            <Link to="/treatments" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
              <Calendar className="mr-3 h-5 w-5 text-medifinder-primary" />
              <span>Mes Traitements</span>
            </Link>
          </li>
          <li>
            <Link to="/notifications" className="flex items-center p-2 hover:bg-gray-100 rounded-md">
              <Bell className="mr-3 h-5 w-5 text-medifinder-primary" />
              <span>Notifications</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default AppLayout;
