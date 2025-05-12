
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Category {
  id: string;
  name: string;
  icon?: string;
}

interface CategoryScrollProps {
  categories: Category[];
  onSelect: (categoryId: string) => void;
  className?: string;
}

export function CategoryScroll({ categories, onSelect, className }: CategoryScrollProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategoryId(categoryId === selectedCategoryId ? null : categoryId);
    onSelect(categoryId);
  };

  return (
    <div className={cn("overflow-x-auto pb-2", className)}>
      <div className="flex gap-3 px-1">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={cn(
              "flex flex-col items-center justify-center p-3 min-w-[4.5rem] rounded-xl transition-all",
              selectedCategoryId === category.id
                ? "bg-medifinder-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            )}
          >
            {category.icon ? (
              <span className="text-lg mb-1">{category.icon}</span>
            ) : (
              <div className="w-8 h-8 bg-white/30 rounded-full mb-1 flex items-center justify-center">
                {category.name.charAt(0)}
              </div>
            )}
            <span className="text-xs whitespace-nowrap">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
