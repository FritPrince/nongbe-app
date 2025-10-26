import React from 'react';

type MedicalIconProps = {
  type: string;
  size?: number;
};

export const MedicalIcon: React.FC<MedicalIconProps> = ({ type, size = 24 }) => {
  const icons = {
    patient: (
      <path d="M12 4a4 4 0 014 4v2h2a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2h2V8a4 4 0 014-4zm0 2a2 2 0 00-2 2v2h4V8a2 2 0 00-2-2z" />
    ),
    professional: (
      <path d="M12 2a4 4 0 014 4v2h2.5A1.5 1.5 0 0120 9.5v7a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 16.5v-7A1.5 1.5 0 015.5 8H8V6a4 4 0 014-4zm0 2a2 2 0 00-2 2v2h4V6a2 2 0 00-2-2z" />
    ),
    // Ajoutez d'autres icônes selon vos besoins
  };

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      width={size} 
      height={size}
      fill="currentColor"
    >
      {icons[type] || icons.patient}
    </svg>
  );
};