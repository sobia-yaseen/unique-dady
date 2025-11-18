import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { MenuIcon, CloseIcon, ChevronDownIcon, BookmarkIcon, SearchIcon } from './Icon';
import ThemeToggle from './ThemeToggle';
import { useSavedItems } from '../contexts/SavedItemsContext';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileSubMenu, setOpenMobileSubMenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { savedArticles, savedStories } = useSavedItems();
  const savedCount = savedArticles.length + savedStories.length;
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMobileMenuOpen]);
  
  // Focus input when search bar opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleMobileMenuToggle = () => {
    if (isMobileMenuOpen) {
      setOpenMobileSubMenu(null);
    }
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileSubMenu(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsSearchOpen(false); // Close search bar on desktop
      closeMobileMenu(); // Close menu on mobile
    }
  };

  return (
    <>
      <header className="bg-brand-dark text-gray-300 shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" aria-label="Unique Dady Home">
                <Logo className="h-10 w-auto text-white hover:text-cyan-400 transition-colors" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className={`hidden lg:flex h-full items-center transition-opacity duration-300 ${isSearchOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              {NAV_LINKS.map((link) => (
                <div key={link.name} className="relative group h-full flex items-center">
                  {link.name === 'Reading List' ? (
                     <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `flex items-center px-4 h-full text-lg font-medium transition-colors ${
                          isActive ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
                        }`
                      }
                    >
                      <div className="relative flex items-center gap-1.5">
                        <BookmarkIcon className="w-5 h-5" />
                        <span>{link.name}</span>
                        {savedCount > 0 && (
                          <span className="absolute -top-1.5 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white ring-2 ring-brand-dark">
                            {savedCount > 9 ? '9+' : savedCount}
                          </span>
                        )}
                      </div>
                    </NavLink>
                  ) : link.children ? (
                    <>
                      <NavLink
                        to={link.path}
                        className={({ isActive }) =>
                          `flex items-center px-4 h-full text-lg font-medium transition-colors ${
                            isActive ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
                          }`
                        }
                      >
                        <span>{link.name}</span>
                        <ChevronDownIcon className="w-4 h-4 ml-1.5 text-gray-400 group-hover:text-white transition-colors" />
                      </NavLink>
                      <div className="absolute top-full left-0 w-56 bg-white dark:bg-slate-800 rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 transition-all duration-300 invisible group-hover:visible z-10">
                        {link.children.map((child) => (
                          <NavLink
                            key={child.name}
                            to={child.path}
                            className={({ isActive }) =>
                              `block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-700 ${
                                isActive ? 'text-cyan-600 dark:text-cyan-400 font-semibold' : 'text-brand-dark dark:text-brand-light'
                              }`
                            }
                          >
                            {child.name}
                          </NavLink>
                        ))}
                      </div>
                    </>
                  ) : (
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `flex items-center px-4 h-full text-lg font-medium transition-colors ${
                          isActive ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
                        }`
                      }
                      end={link.path === '/'}
                    >
                      {link.name}
                    </NavLink>
                  )}
                </div>
              ))}
            </nav>
            
            {/* Desktop Search */}
            <div className="hidden lg:flex flex-1 justify-end items-center">
              <form onSubmit={handleSearchSubmit} className={`relative transition-all duration-300 ease-in-out ${isSearchOpen ? 'w-full max-w-md' : 'w-0'}`}>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, stories, tips..."
                  className={`w-full bg-gray-700 text-white rounded-full px-4 py-2 pl-10 transition-opacity duration-300 ease-in-out ${isSearchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                  aria-label="Search"
                />
                <div className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 ${isSearchOpen ? 'opacity-100' : 'opacity-0'}`}>
                  <SearchIcon className="w-5 h-5"/>
                </div>
              </form>
            </div>


            {/* Right side items */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)} 
                className="hidden lg:inline-flex p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700"
                aria-label={isSearchOpen ? 'Close search' : 'Open search'}
              >
                {isSearchOpen ? <CloseIcon className="w-6 h-6"/> : <SearchIcon className="w-6 h-6"/>}
              </button>
              <ThemeToggle />
              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <button
                  onClick={handleMobileMenuToggle}
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="mobile-menu"
                >
                  <span className="sr-only">Open main menu</span>
                  <MenuIcon className="block h-6 w-6" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-60"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />

        {/* Menu Panel */}
        <div className={`relative flex flex-col w-full max-w-xs h-full bg-brand-dark shadow-xl transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <Link to="/" onClick={closeMobileMenu} aria-label="Unique Dady Home">
              <Logo className="h-8 w-auto text-white" />
            </Link>
            <button
              onClick={handleMobileMenuToggle}
              className="p-2 text-gray-400 hover:text-white"
            >
              <span className="sr-only">Close menu</span>
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          
          {/* Mobile Search */}
          <div className="p-4 border-b border-gray-700">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-gray-700 text-white rounded-md py-2 px-3 pl-10"
                aria-label="Search"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <SearchIcon className="w-5 h-5" />
              </div>
            </form>
          </div>

          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <div key={link.name}>
                {link.name === 'Reading List' ? (
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`
                    }
                    onClick={closeMobileMenu}
                  >
                    <BookmarkIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span>{link.name}</span>
                    {savedCount > 0 && (
                      <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500 text-xs font-bold text-white">
                        {savedCount > 9 ? '9+' : savedCount}
                      </span>
                    )}
                  </NavLink>
                ) : link.children ? (
                  <>
                    <button
                      onClick={() => setOpenMobileSubMenu(openMobileSubMenu === link.name ? null : link.name)}
                      className="w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                      aria-expanded={openMobileSubMenu === link.name}
                    >
                      <span>{link.name}</span>
                      <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${openMobileSubMenu === link.name ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`pl-4 mt-1 space-y-1 overflow-hidden transition-all duration-300 ease-in-out ${openMobileSubMenu === link.name ? 'max-h-96' : 'max-h-0'}`}>
                      {link.children.map((child) => (
                        <NavLink
                          key={child.name}
                          to={child.path}
                          className={({ isActive }) =>
                            `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`
                          }
                          onClick={closeMobileMenu}
                        >
                          {child.name}
                        </NavLink>
                      ))}
                    </div>
                  </>
                ) : (
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`
                    }
                    onClick={closeMobileMenu}
                    end={link.path === '/'}
                  >
                    {link.name}
                  </NavLink>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;