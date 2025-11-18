
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-white dark:bg-brand-dark rounded-xl shadow-lg dark:border dark:border-slate-700 overflow-hidden transform hover:-translate-y-1 transition-all duration-300 ${className}`}
    >
      <div className="p-6 md:p-8">
        {children}
      </div>
    </div>
  );
};

export default Card;