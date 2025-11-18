import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ARTICLES, CATEGORIES } from '../data/articles';
import { ChevronDownIcon, BookmarkIcon } from '../components/Icon';
import Banner from '../components/Banner';
import Card from '../components/Card';
import StructuredData from '../components/StructuredData';
import { useSavedItems } from '../contexts/SavedItemsContext';
import ShareButtons from '../components/ShareButtons';

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const ArticleDetail: React.FC = () => {
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const article = ARTICLES.find(a => a.slug === articleSlug);
  const contentRef = useRef<HTMLDivElement>(null);
  const { isArticleSaved, toggleArticle } = useSavedItems();

  useEffect(() => {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }

    if (article) {
      document.title = `${article.title} | Unique Dady`;
      meta.setAttribute('content', article.summary);
    } else {
      document.title = 'Article Not Found | Unique Dady';
      meta.setAttribute('content', "Sorry, we couldn't find the article you're looking for.");
    }
  }, [article]);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;

      const element = contentRef.current;
      const { top, height } = element.getBoundingClientRect();
      const headerHeight = 80; // from h-20 in Header.tsx

      const scrolled = headerHeight - top;
      const totalScrollable = height - window.innerHeight + headerHeight;
      
      if (scrolled < 0) {
        setScrollProgress(0);
        return;
      }
      if (scrolled > totalScrollable) {
        setScrollProgress(100);
        return;
      }
      
      const progress = (scrolled / totalScrollable) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headings = useMemo(() => {
    if (!article) return [];
    return article.content
      .filter(item => item.type === 'h2' && typeof item.text === 'string')
      .map(item => ({
        text: item.text as string,
        slug: slugify(item.text as string),
      }));
  }, [article]);
  
  const relatedArticles = useMemo(() => {
    if (!article) return [];
    // Shuffle the array to show different articles on each load
    const shuffle = (arr: any[]) => [...arr].sort(() => 0.5 - Math.random());
    
    return shuffle(
      ARTICLES.filter(a => a.categorySlug === article.categorySlug && a.slug !== article.slug)
    ).slice(0, 3);
  }, [article]);


  if (!article) {
    return (
      <div className="text-center py-20">
        <Banner 
          title="Article Not Found"
          subtitle="Sorry, we couldn't find the article you're looking for."
        />
        <Link to="/articles" className="mt-6 inline-block bg-brand-primary text-white font-bold py-3 px-6 rounded-full hover:bg-cyan-600 transition-colors">
          Back to All Articles
        </Link>
      </div>
    );
  }

  const category = CATEGORIES.find(c => c.slug === article.categorySlug);
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.summary,
    "image": `https://picsum.photos/seed/${article.slug}/1200/630`,
    "author": {
      "@type": "Organization",
      "name": "Unique Dady"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Unique Dady",
      "logo": {
        "@type": "ImageObject",
        "url": "https://uniquedady.com/logo.png"
      }
    },
    "datePublished": "2025-10-01", // Placeholder date
    "dateModified": "2025-10-01" // Placeholder date
  };

  const TableOfContents = ({ isMobile = false }) => (
    <div className={isMobile ? 'lg:hidden' : 'hidden lg:block'}>
      <div className={isMobile ? `border dark:border-slate-700 rounded-lg mb-8` : `sticky top-24`}>
        <button
          className={`w-full flex justify-between items-center p-4 font-bold text-lg ${isMobile ? '' : 'text-brand-dark dark:text-brand-light'}`}
          onClick={() => isMobile && setIsTocOpen(!isTocOpen)}
          aria-expanded={isTocOpen}
        >
          {isMobile ? 'In this article' : 'Table of Contents'}
          {isMobile && <ChevronDownIcon className={`w-5 h-5 transition-transform ${isTocOpen ? 'rotate-180' : ''}`} />}
        </button>
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobile ? (isTocOpen ? 'max-h-96' : 'max-h-0') : ''}`}>
          <nav className="p-4 border-t dark:border-slate-700">
            <ul className="space-y-3">
              {headings.map((heading) => (
                <li key={heading.slug}>
                  <a
                    href={`#${heading.slug}`}
                    onClick={() => isMobile && setIsTocOpen(false)}
                    className="text-brand-secondary dark:text-slate-400 hover:text-brand-primary transition-colors text-sm"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="relative">
        <Banner 
          emoji={article.emoji}
          title={article.title}
          subtitle={category ? `Filed under: ${category.name}` : ''}
        />
        <div className="absolute top-6 right-6 md:top-8 md:right-8">
            <button
              onClick={() => toggleArticle(article.slug)}
              aria-label={isArticleSaved(article.slug) ? 'Remove from saved' : 'Save for later'}
              title={isArticleSaved(article.slug) ? 'Remove from saved' : 'Save for later'}
              className="flex items-center gap-2 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-sm py-2 px-4 rounded-full text-brand-secondary dark:text-brand-light hover:text-brand-primary dark:hover:text-cyan-400 hover:scale-105 transition-all duration-200 shadow-sm"
            >
              <BookmarkIcon filled={isArticleSaved(article.slug)} className="w-5 h-5" />
              <span className="font-semibold text-sm hidden sm:inline">{isArticleSaved(article.slug) ? 'Saved' : 'Save'}</span>
            </button>
        </div>
      </div>
      <div 
        className="fixed top-20 left-0 w-full h-1.5 bg-cyan-100 dark:bg-slate-700 z-40" 
        role="progressbar" 
        aria-valuenow={scrollProgress} 
        aria-valuemin={0} 
        aria-valuemax={100}
        aria-label="Article reading progress"
      >
        <div 
          className="h-full bg-brand-primary" 
          style={{ width: `${scrollProgress}%`, transition: 'width 50ms linear' }}
        />
      </div>
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-6 md:p-10 rounded-xl shadow-lg max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          <div className="lg:col-span-3" ref={contentRef}>
            
            <blockquote className="my-10 p-6 bg-brand-light/60 dark:bg-slate-800/60 rounded-lg border-l-4 border-brand-primary">
              <p className="text-xl italic text-brand-dark dark:text-brand-light leading-relaxed">
                {article.summary}
              </p>
            </blockquote>
            
            <TableOfContents isMobile />
            
            <article className="prose dark:prose-invert lg:prose-xl max-w-none text-brand-secondary dark:text-slate-300 leading-relaxed">
              {article.content.map((item, index) => {
                if (item.type === 'h2' && typeof item.text === 'string') {
                  return <h2 key={index} id={slugify(item.text)} className="text-3xl font-bold text-brand-dark dark:text-brand-light mt-12 mb-4 scroll-mt-20">{item.text}</h2>;
                }
                if (item.type === 'ul' && Array.isArray(item.text)) {
                  return (
                    <ul key={index} className="list-disc pl-6 space-y-2 my-4">
                      {item.text.map((li, liIndex) => (
                        <li key={liIndex}>{li}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={index} className="my-4">{item.text}</p>;
              })}
            </article>

            <ShareButtons 
              title={article.title} 
              url={window.location.href} 
              text={`Check out this article from Unique Dady: "${article.title}"`} 
            />

          </div>
          <aside className="lg:col-span-1">
            <TableOfContents />
          </aside>
        </div>
        
        <div className="mt-16 pt-8 border-t dark:border-slate-700">
          {relatedArticles.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-8">You Might Also Like</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArticles.map(related => (
                  <Link to={`/article/${related.slug}`} key={related.slug} className="block">
                    <Card className="h-full flex flex-col">
                      <div className="flex-grow">
                        <p className="text-4xl mb-4">{related.emoji}</p>
                        <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2">{related.title}</h3>
                        <p className="text-brand-secondary dark:text-slate-300">{related.summary}</p>
                      </div>
                      <div className="mt-4">
                        <span className="text-brand-primary font-semibold">Read More &rarr;</span>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div className="text-center">
            <Link to="/articles" className="text-brand-primary font-semibold hover:underline">
              &larr; Back to All Articles
            </Link>
          </div>
        </div>

      </div>
    </>
  );
};

export default ArticleDetail;