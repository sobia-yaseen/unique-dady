import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

interface SavedItemsContextType {
  savedArticles: string[];
  savedStories: string[];
  isArticleSaved: (slug: string) => boolean;
  isStorySaved: (slug: string) => boolean;
  toggleArticle: (slug: string) => void;
  toggleStory: (slug: string) => void;
}

const SavedItemsContext = createContext<SavedItemsContextType | undefined>(undefined);

const getFromStorage = <T,>(key: string, defaultValue: T): T => {
  if (typeof window !== 'undefined') {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage key “${key}”:`, error);
      return defaultValue;
    }
  }
  return defaultValue;
};

export const SavedItemsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [savedArticles, setSavedArticles] = useState<string[]>(() => getFromStorage<string[]>('savedArticles', []));
  const [savedStories, setSavedStories] = useState<string[]>(() => getFromStorage<string[]>('savedStories', []));

  useEffect(() => {
    try {
      window.localStorage.setItem('savedArticles', JSON.stringify(savedArticles));
    } catch (error) {
      console.error('Error saving articles to localStorage:', error);
    }
  }, [savedArticles]);

  useEffect(() => {
    try {
      window.localStorage.setItem('savedStories', JSON.stringify(savedStories));
    } catch (error) {
      console.error('Error saving stories to localStorage:', error);
    }
  }, [savedStories]);

  const isArticleSaved = (slug: string) => savedArticles.includes(slug);
  const isStorySaved = (slug: string) => savedStories.includes(slug);

  const toggleArticle = (slug: string) => {
    setSavedArticles(prev =>
      prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]
    );
  };

  const toggleStory = (slug: string) => {
    setSavedStories(prev =>
      prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]
    );
  };

  const value = {
    savedArticles,
    savedStories,
    isArticleSaved,
    isStorySaved,
    toggleArticle,
    toggleStory,
  };

  return (
    <SavedItemsContext.Provider value={value}>
      {children}
    </SavedItemsContext.Provider>
  );
};

export const useSavedItems = (): SavedItemsContextType => {
  const context = useContext(SavedItemsContext);
  if (context === undefined) {
    throw new Error('useSavedItems must be used within a SavedItemsProvider');
  }
  return context;
};
