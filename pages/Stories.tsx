import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { STORIES } from '../data/stories';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';
import { useSavedItems } from '../contexts/SavedItemsContext';
import { BookmarkIcon } from '../components/Icon';

const Stories: React.FC = () => {
  useEffect(() => {
    document.title = 'Dad Stories | Real Fatherhood Experiences & Parenting Journeys | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Explore our collection of authentic fatherhood stories and dad experiences. Read relatable parenting journeys and find connection in the shared adventure of being a dad.');
  }, []);
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": STORIES.map((story, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://uniquedady.com/#/story/${story.slug}`,
      "name": story.title,
    })),
  };

  const { isStorySaved, toggleStory } = useSavedItems();
  
  const handleSaveClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleStory(slug);
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="space-y-12">
        <Banner 
          title="Dad Stories"
          subtitle="Welcome to the heart of our community. A space for real fatherhood stories—the triumphs, the struggles, and the hilarious, messy moments in between. Every dad has a story, and every story matters."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {STORIES.map((story) => (
            <Link to={`/story/${story.slug}`} key={story.slug} className="block group bg-white dark:bg-brand-dark rounded-xl shadow-lg dark:border dark:border-slate-700 overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
              <div className="h-full flex flex-col relative">
                <button
                  onClick={(e) => handleSaveClick(e, story.slug)}
                  aria-label={isStorySaved(story.slug) ? 'Remove from saved' : 'Save for later'}
                  title={isStorySaved(story.slug) ? 'Remove from saved' : 'Save for later'}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                >
                  <BookmarkIcon filled={isStorySaved(story.slug)} className="w-5 h-5" />
                </button>
                <img src={story.image} alt={story.title} className="w-full h-48 object-cover" />
                <div className="p-6 flex-grow flex flex-col">
                  <h2 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2 group-hover:text-brand-primary dark:group-hover:text-cyan-400 transition-colors">{story.title}</h2>
                  <p className="text-sm text-gray-500 dark:text-slate-400 mb-4">{story.author} &middot; {story.date}</p>
                  <p className="text-brand-secondary dark:text-slate-300 italic flex-grow">"{story.excerpt}"</p>
                  <div className="mt-6">
                    <span className="text-brand-primary font-semibold">Read the Full Story &rarr;</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="bg-brand-dark text-white rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-3">You Have a Story to Tell</h2>
          <p className="max-w-xl mx-auto text-gray-300 mb-6">
            Your <span className="font-semibold">dad experiences</span> are unique and valuable. By sharing your journey, you could inspire, comfort, or simply bring a knowing smile to another dad's face. We'd be honored to hear from you.
          </p>
          <Link
            to="/contact"
            className="bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 duration-300 text-lg"
          >
            Share Your Story
          </Link>
        </div>
      </div>
    </>
  );
};

export default Stories;
