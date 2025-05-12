
import React from 'react';
import { Link } from 'react-router-dom';

interface ArticleCardProps {
  id: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ 
  id, 
  title, 
  category, 
  image,
  excerpt 
}) => {
  return (
    <Link to={`/articles/${id}`} className="block">
      <div className="rounded-lg overflow-hidden shadow-sm card-hover">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-32 object-cover"
        />
        <div className="p-3 bg-white">
          <div className="bg-medifinder-secondary text-medifinder-primary px-2 py-1 rounded-full text-xs font-medium inline-block mb-2">
            {category}
          </div>
          <h3 className="font-semibold text-sm text-medifinder-dark">{title}</h3>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{excerpt}</p>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
