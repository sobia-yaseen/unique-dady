import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Banner from '../components/Banner';
import Card from '../components/Card';
import { useSavedItems } from '../contexts/SavedItemsContext';
import { ARTICLES } from '../data/articles';
import { STORIES } from '../data/stories';
import { BookmarkIcon } from '../components/Icon';

const Saved: React.FC = () => {
  useEffect(() => {
    document.title = 'My Reading List | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Your personal reading list of saved articles and stories from Unique Dady. Catch up on your saved content anytime.");
  }, []);

  const { savedArticles, savedStories, toggleArticle, toggleStory } = useSavedItems();

  const savedArticleDetails = ARTICLES.filter(article => savedArticles.includes(article.slug));
  const savedStoryDetails = STORIES.filter(story => savedStories.includes(story.slug));
  
  const handleToggle = (e: React.MouseEvent, type: 'article' | 'story', slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (type === 'article') {
      toggleArticle(slug);
    } else {
      toggleStory(slug);
    }
  };


  return (
    <div className="space-y-12">
      <Banner 
        emoji="🔖"
        title="My Reading List"
        subtitle="Your personal reading list. Catch up on the articles and stories you've saved."
      />

      {(savedArticleDetails.length === 0 && savedStoryDetails.length === 0) ? (
        <div className="text-center bg-white dark:bg-brand-dark p-12 rounded-xl shadow-md">
          <BookmarkIcon className="w-16 h-16 mx-auto text-brand-secondary/30 dark:text-slate-600" />
          <h2 className="mt-4 text-2xl font-bold text-brand-dark dark:text-brand-light">Your reading list is empty.</h2>
          <p className="mt-2 text-brand-secondary dark:text-slate-400">
            Click the bookmark icon on any article or story to save it here for later.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link to="/articles" className="bg-brand-primary text-white font-bold py-2 px-6 rounded-full hover:bg-cyan-600 transition-colors">
              Browse Articles
            </Link>
            <Link to="/stories" className="bg-brand-dark text-white font-bold py-2 px-6 rounded-full hover:bg-slate-700 transition-colors">
              Read Stories
            </Link>
          </div>
        </div>
      ) : (
        <>
          {savedArticleDetails.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light mb-6">Saved Articles</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {savedArticleDetails.map(article => (
                  <Link to={`/article/${article.slug}`} key={article.slug} className="block group">
                    <Card className="h-full flex flex-col relative">
                      <button
                        onClick={(e) => handleToggle(e, 'article', article.slug)}
                        aria-label="Remove from saved"
                        title="Remove from saved"
                        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                      >
                        <BookmarkIcon filled className="w-5 h-5" />
                      </button>
                      <div className="flex-grow">
                        <p className="text-4xl mb-4">{article.emoji}</p>
                        <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2 group-hover:text-brand-primary dark:group-hover:text-cyan-400 transition-colors">{article.title}</h3>
                        <p className="text-brand-secondary dark:text-slate-300">{article.summary}</p>
                      </div>
                      <div className="mt-4">
                        <span className="text-brand-primary font-semibold">Read More &rarr;</span>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {savedStoryDetails.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light my-6">Saved Stories</h2>
              <div className="grid gap-8 md:grid-cols-2">
                {savedStoryDetails.map(story => (
                   <Link to={`/story/${story.slug}`} key={story.slug} className="block group bg-white dark:bg-brand-dark rounded-xl shadow-lg dark:border dark:border-slate-700 overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
                     <div className="h-full flex flex-col relative">
                       <button
                          onClick={(e) => handleToggle(e, 'story', story.slug)}
                          aria-label="Remove from saved"
                          title="Remove from saved"
                          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                        >
                          <BookmarkIcon filled className="w-5 h-5" />
                       </button>
                       <img src={story.image} alt={story.title} className="w-full h-48 object-cover" />
                       <div className="p-6 flex-grow flex flex-col">
                         <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2 group-hover:text-brand-primary dark:group-hover:text-cyan-400 transition-colors">{story.title}</h3>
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
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Saved;