import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CookieIcon, CloseIcon } from './Icon';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // We use a timeout to delay the appearance slightly, making it less jarring.
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        const consentStatus = localStorage.getItem('cookie_consent_status');
        if (!consentStatus) {
          setIsVisible(true);
        }
      }
    }, 1000); // 1 second delay

    return () => clearTimeout(timer);
  }, []);

  const handleAction = (status: 'accepted' | 'declined') => {
    localStorage.setItem('cookie_consent_status', status);
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-sm p-6 bg-white dark:bg-brand-dark rounded-xl shadow-2xl border dark:border-slate-700 animate-slide-in-right">
      {/* close button */}
      <button
        onClick={() => handleAction('declined')}
        className="absolute top-3 right-3 p-1 text-gray-400 hover:text-brand-dark dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
        aria-label="Close cookie consent banner"
      >
        <CloseIcon className="w-5 h-5" />
      </button>

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 text-brand-primary mt-1">
          <CookieIcon className="w-8 h-8" />
        </div>
        <div className="flex-grow">
          <h3 className="font-bold text-brand-dark dark:text-brand-light">We Value Your Privacy</h3>
          <p className="text-sm text-brand-secondary dark:text-slate-300 mt-1">
            We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies. Read our{' '}
            <Link to="/privacy-policy" className="font-semibold text-brand-primary hover:underline">
              Privacy Policy
            </Link>.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => handleAction('accepted')}
              className="w-full bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-600 transition-colors duration-300 text-sm"
            >
              Accept
            </button>
            <button
              onClick={() => handleAction('declined')}
              className="w-full bg-gray-200 dark:bg-slate-700 text-brand-secondary dark:text-brand-light font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors duration-300 text-sm"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;