
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface SearchBarProps {
  className?: string;
  placeholder?: string;
  onSearch?: (query: string) => void;
}

export function SearchBar({ className, placeholder = "Rechercher un médicament...", onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!query.trim()) {
      toast({
        title: "Champ vide",
        description: "Veuillez saisir un terme de recherche",
        variant: "destructive",
      });
      return;
    }
    
    if (onSearch) {
      onSearch(query);
    } else {
      console.log("Recherche:", query);
      toast({
        title: "Recherche lancée",
        description: `Recherche de "${query}" en cours...`,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("relative", className)}>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="medifinder-input pr-12"
        />
        <button 
          type="submit"
          className="absolute right-1 top-1/2 -translate-y-1/2 bg-medifinder-primary text-white p-2 rounded-full hover:bg-medifinder-primary/90"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}
