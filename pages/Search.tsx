import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Banner from '../components/Banner';
import Card from '../components/Card';

import { ARTICLES } from '../data/articles';
import { STORIES } from '../data/stories';
import { INITIAL_TIPS } from '../data/tips';
import { INITIAL_JOKES } from '../data/jokes';

import { Article, Story, DadTip } from '../types';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [searchResults, setSearchResults] = useState<{
    articles: Article[];
    stories: Story[];
    tips: DadTip[];
    jokes: DadTip[];
  }>({ articles: [], stories: [], tips: [], jokes: [] });

  useEffect(() => {
    document.title = `Search results for "${query}" | Unique Dady`;
    
    if (query) {
      const lowerCaseQuery = query.toLowerCase();

      const filteredArticles = ARTICLES.filter(article => 
        article.title.toLowerCase().includes(lowerCaseQuery) ||
        article.summary.toLowerCase().includes(lowerCaseQuery) ||
        article.content.some(content => 
            typeof content.text === 'string' ? content.text.toLowerCase().includes(lowerCaseQuery) : content.text.join(' ').toLowerCase().includes(lowerCaseQuery)
        )
      );

      const filteredStories = STORIES.filter(story => 
        story.title.toLowerCase().includes(lowerCaseQuery) ||
        story.excerpt.toLowerCase().includes(lowerCaseQuery) ||
        story.content.some(content => content.text.toLowerCase().includes(lowerCaseQuery))
      );
      
      const filteredTips = INITIAL_TIPS.filter(tip => 
        tip.text.toLowerCase().includes(lowerCaseQuery)
      );

      const filteredJokes = INITIAL_JOKES.filter(joke =>
        joke.text.toLowerCase().includes(lowerCaseQuery)
      );
      
      setSearchResults({
        articles: filteredArticles,
        stories: filteredStories,
        tips: filteredTips,
        jokes: filteredJokes,
      });
    } else {
      setSearchResults({ articles: [], stories: [], tips: [], jokes: [] });
    }
  }, [query]);

  const totalResults = searchResults.articles.length + searchResults.stories.length + searchResults.tips.length + searchResults.jokes.length;

  return (
    <div className="space-y-12">
      <Banner 
        title={query ? `Search Results for "${query}"` : "Search"}
        subtitle={query ? `Found ${totalResults} results across the site.` : "Please enter a search term in the header to begin."}
      />

      {totalResults > 0 ? (
        <div className="space-y-12">
          {searchResults.articles.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light mb-6">Articles ({searchResults.articles.length})</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {searchResults.articles.map(article => (
                  <Link to={`/article/${article.slug}`} key={article.slug} className="block group">
                    <Card className="h-full flex flex-col">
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

          {searchResults.stories.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light mb-6">Stories ({searchResults.stories.length})</h2>
              <div className="grid gap-8 md:grid-cols-2">
                {searchResults.stories.map(story => (
                  <Link to={`/story/${story.slug}`} key={story.slug} className="block group">
                    <Card className="h-full flex flex-col">
                      <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2 group-hover:text-brand-primary dark:group-hover:text-cyan-400 transition-colors">{story.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-slate-400 mb-4">{story.author}</p>
                      <p className="text-brand-secondary dark:text-slate-300 italic flex-grow">"{story.excerpt}"</p>
                      <div className="mt-4">
                        <span className="text-brand-primary font-semibold">Read Full Story &rarr;</span>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {searchResults.tips.length > 0 && (
             <section>
              <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light mb-6">Dad Tips ({searchResults.tips.length})</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {searchResults.tips.map(tip => (
                  <Card key={tip.id}><p className="text-brand-secondary dark:text-slate-300 text-lg">"{tip.text}"</p></Card>
                ))}
              </div>
            </section>
          )}

          {searchResults.jokes.length > 0 && (
             <section>
              <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light mb-6">Dad Jokes ({searchResults.jokes.length})</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {searchResults.jokes.map(joke => (
                  <Card key={joke.id}><p className="text-brand-secondary dark:text-slate-300 text-lg">"{joke.text}"</p></Card>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        query && (
          <div className="text-center bg-white dark:bg-brand-dark p-12 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-brand-dark dark:text-brand-light">No results found.</h2>
            <p className="mt-2 text-brand-secondary dark:text-slate-400">
              We couldn't find anything matching your search. Try a different term!
            </p>
          </div>
        )
      )}
    </div>
  );
};

export default Search;
