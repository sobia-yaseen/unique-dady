import React from 'react';

interface BannerProps {
  emoji?: string;
  title: string;
  subtitle: string;
}

const Banner: React.FC<BannerProps> = ({ emoji, title, subtitle }) => {
  return (
    <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 rounded-xl shadow-md p-8 md:p-10 mb-8 w-full">
      <div className="text-center">
        {emoji && <div className="text-5xl md:text-6xl mb-4">{emoji}</div>}
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark dark:text-brand-light leading-tight mb-3">{title}</h1>
        <p className="text-lg text-brand-secondary dark:text-slate-300 max-w-3xl mx-auto">{subtitle}</p>
      </div>
    </div>
  );
};

export default Banner;