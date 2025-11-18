import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ARTICLES, CATEGORIES } from '../data/articles';
import Card from '../components/Card';
import Banner from '../components/Banner';
import { Category } from '../types';
import StructuredData from '../components/StructuredData';
import { useSavedItems } from '../contexts/SavedItemsContext';
import { BookmarkIcon } from '../components/Icon';

const Articles: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const { isArticleSaved, toggleArticle } = useSavedItems();

  const currentCategory = categorySlug 
    ? CATEGORIES.find(cat => cat.slug === categorySlug)
    : null;

  useEffect(() => {
    const title = currentCategory 
      ? `${currentCategory.name} Articles | Unique Dady` 
      : 'All Articles | Unique Dady';
    
    const description = currentCategory
      ? currentCategory.description
      : 'Explore our full library of tips, guides, and stories for modern dads, covering everything from newborn care to lifestyle hacks.';

    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [currentCategory]);

  const filteredArticles = categorySlug
    ? ARTICLES.filter(article => article.categorySlug === categorySlug)
    : ARTICLES;

  const bannerTitle = currentCategory ? `${currentCategory.name}` : "All Articles";
  const bannerSubtitle = currentCategory 
    ? currentCategory.description
    : "Explore our full library of tips, guides, and stories for modern dads.";
    
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": filteredArticles.map((article, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://uniquedady.com/#/article/${article.slug}`,
      "name": article.title,
    })),
  };

  const handleSaveClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleArticle(slug);
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="space-y-8">
        <Banner 
          title={bannerTitle}
          subtitle={bannerSubtitle}
        />

        {filteredArticles.length === 0 ? (
          <p className="text-center text-brand-secondary dark:text-slate-300">No articles found in this category yet.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map(article => (
              <Link to={`/article/${article.slug}`} key={article.slug} className="block group">
                <Card className="h-full flex flex-col relative">
                  <button
                    onClick={(e) => handleSaveClick(e, article.slug)}
                    aria-label={isArticleSaved(article.slug) ? 'Remove from saved' : 'Save for later'}
                    title={isArticleSaved(article.slug) ? 'Remove from saved' : 'Save for later'}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/70 dark:bg-brand-dark/70 text-brand-secondary dark:text-brand-light hover:text-brand-primary dark:hover:text-cyan-400 hover:scale-110 transition-all duration-200"
                  >
                    <BookmarkIcon filled={isArticleSaved(article.slug)} className="w-6 h-6" />
                  </button>
                  <div className="flex-grow">
                    <p className="text-4xl mb-4">{article.emoji}</p>
                    <h2 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2 group-hover:text-brand-primary dark:group-hover:text-cyan-400 transition-colors">{article.title}</h2>
                    <p className="text-brand-secondary dark:text-slate-300">{article.summary}</p>
                  </div>
                  <div className="mt-4">
                    <span className="text-brand-primary font-semibold">Read More &rarr;</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Articles;