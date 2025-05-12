
import React from 'react';

interface MedifinderLogoProps {
  className?: string;
  variant?: 'default' | 'white';
}

const MedifinderLogo: React.FC<MedifinderLogoProps> = ({ className = "", variant = 'default' }) => {
  const textColor = variant === 'white' ? 'text-white' : 'text-medifinder-dark';
  
  return (
    <div className={`flex items-center ${className}`}>
      <div className="w-8 h-8 bg-medifinder-primary rounded-lg flex items-center justify-center mr-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 5.5C8 4.11929 9.11929 3 10.5 3H13.5C14.8807 3 16 4.11929 16 5.5V8.5C16 9.88071 14.8807 11 13.5 11H10.5C9.11929 11 8 9.88071 8 8.5V5.5Z" fill="white"/>
          <path d="M8 15.5C8 14.1193 9.11929 13 10.5 13H13.5C14.8807 13 16 14.1193 16 15.5V18.5C16 19.8807 14.8807 21 13.5 21H10.5C9.11929 21 8 19.8807 8 18.5V15.5Z" fill="white"/>
          <path d="M3 10.5C3 9.11929 4.11929 8 5.5 8H8.5C9.88071 8 11 9.11929 11 10.5V13.5C11 14.8807 9.88071 16 8.5 16H5.5C4.11929 16 3 14.8807 3 13.5V10.5Z" fill="white"/>
          <path d="M13 10.5C13 9.11929 14.1193 8 15.5 8H18.5C19.8807 8 21 9.11929 21 10.5V13.5C21 14.8807 19.8807 16 18.5 16H15.5C14.1193 16 13 14.8807 13 13.5V10.5Z" fill="white"/>
        </svg>
      </div>
      <span className={`text-xl font-bold ${textColor}`}>MediFinder</span>
    </div>
  );
};

export default MedifinderLogo;
