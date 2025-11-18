import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { STORIES } from '../data/stories';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';
import { useSavedItems } from '../contexts/SavedItemsContext';
import { BookmarkIcon } from '../components/Icon';
import ShareButtons from '../components/ShareButtons';

const StoryDetail: React.FC = () => {
  const { storySlug } = useParams<{ storySlug: string }>();
  const story = STORIES.find(s => s.slug === storySlug);
  const { isStorySaved, toggleStory } = useSavedItems();

  useEffect(() => {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }

    if (story) {
      document.title = `${story.title} | Unique Dady`;
      meta.setAttribute('content', story.excerpt);
    } else {
      document.title = 'Story Not Found | Unique Dady';
      meta.setAttribute('content', "Sorry, we couldn't find the story you're looking for.");
    }
  }, [story]);

  if (!story) {
    return (
      <div className="text-center py-10">
        <Banner 
          title="Story Not Found"
          subtitle="Sorry, we couldn't find the story you're looking for."
        />
        <Link to="/stories" className="mt-6 inline-block bg-brand-primary text-white font-bold py-3 px-6 rounded-full hover:bg-cyan-600 transition-colors">
          Back to All Stories
        </Link>
      </div>
    );
  }
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": story.title,
    "description": story.excerpt,
    "image": story.image,
    "author": {
      "@type": "Person",
      "name": story.author.replace('By ', '')
    },
    "publisher": {
      "@type": "Organization",
      "name": "Unique Dady",
      "logo": {
        "@type": "ImageObject",
        "url": "https://uniquedady.com/logo.png"
      }
    },
    "datePublished": new Date(story.date).toISOString(),
    "dateModified": new Date(story.date).toISOString()
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="relative">
        <Banner 
          title={story.title}
          subtitle={`${story.author} · ${story.date}`}
        />
        <div className="absolute top-6 right-6 md:top-8 md:right-8">
            <button
              onClick={() => toggleStory(story.slug)}
              aria-label={isStorySaved(story.slug) ? 'Remove from saved' : 'Save for later'}
              title={isStorySaved(story.slug) ? 'Remove from saved' : 'Save for later'}
              className="flex items-center gap-2 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-sm py-2 px-4 rounded-full text-brand-secondary dark:text-brand-light hover:text-brand-primary dark:hover:text-cyan-400 hover:scale-105 transition-all duration-200 shadow-sm"
            >
              <BookmarkIcon filled={isStorySaved(story.slug)} className="w-5 h-5" />
              <span className="font-semibold text-sm hidden sm:inline">{isStorySaved(story.slug) ? 'Saved' : 'Save'}</span>
            </button>
        </div>
      </div>
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-6 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto">
        <img 
          src={story.image} 
          alt={story.title} 
          className="rounded-lg shadow-md w-full h-auto object-cover mb-8"
        />
        <article className="prose dark:prose-invert lg:prose-xl max-w-none text-brand-secondary dark:text-slate-300 leading-relaxed">
          {story.content.map((item, index) => {
            if (item.type === 'h2') {
              return <h2 key={index} className="text-3xl font-bold text-brand-dark dark:text-brand-light mt-10 mb-4">{item.text}</h2>;
            }
            if (item.type === 'blockquote') {
              return (
                <blockquote key={index} className="my-8 p-4 bg-brand-light/60 dark:bg-slate-800/60 rounded-lg border-l-4 border-brand-primary text-xl italic text-brand-dark dark:text-brand-light">
                  {item.text}
                </blockquote>
              );
            }
            return <p key={index} className="my-4">{item.text}</p>;
          })}
        </article>

        <ShareButtons 
          title={story.title} 
          url={window.location.href} 
          text={`Read this story on Unique Dady: "${story.title}"`} 
        />

        <div className="mt-16 pt-8 border-t dark:border-slate-700 text-center">
          <Link to="/stories" className="text-brand-primary font-semibold hover:underline">
            &larr; Back to All Stories
          </Link>
        </div>
      </div>
    </>
  );
};

export default StoryDetail;