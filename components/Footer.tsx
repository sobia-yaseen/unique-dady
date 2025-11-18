import React from 'react';
import { Link } from 'react-router-dom';
import { TwitterIcon, GithubIcon, LinkedInIcon } from './Icon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-sm order-3 md:order-1">&copy; {new Date().getFullYear()} Unique Dady. All Rights Reserved.</p>
          <div className="flex space-x-6 order-2 md:order-2">
            <Link to="/privacy-policy" className="hover:text-white transition-colors text-sm">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors text-sm">Terms & Conditions</Link>
          </div>
          <div className="flex space-x-6 order-1 md:order-3">
            <a href="#" className="hover:text-white transition-colors"><TwitterIcon className="h-6 w-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><GithubIcon className="h-6 w-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><LinkedInIcon className="h-6 w-6" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
