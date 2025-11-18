import React, { useState, useCallback, useEffect } from 'react';
import { DadTip } from '../types'; // Reusing the DadTip type for jokes
import { generateDadJoke } from '../services/geminiService';
import Card from '../components/Card';
import { TwitterIcon, CopyIcon, CheckIcon } from '../components/Icon';
import Banner from '../components/Banner';
import { INITIAL_JOKES } from '../data/jokes';

const LoadingSpinner: React.FC = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

const DadJokes: React.FC = () => {
  const [jokes, setJokes] = useState<DadTip[]>(INITIAL_JOKES);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedJokeId, setCopiedJokeId] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Dad Joke Generator | Unique Dady";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Get your daily dose of eye-rolling humor! Generate an endless supply of classic, family-friendly dad jokes with our AI-powered generator. Guaranteed to make your kids groan.");
  }, []);

  const handleGenerateJoke = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newJokeText = await generateDadJoke();
      const newJoke: DadTip = {
        id: Date.now(),
        text: newJokeText,
      };
      setJokes(prevJokes => [newJoke, ...prevJokes]);
    } catch (err) {
      setError("Failed to fetch a new joke. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleCopy = (textToCopy: string, jokeId: number) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedJokeId(jokeId);
      setTimeout(() => {
        setCopiedJokeId(null);
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  return (
    <div className="space-y-8">
      <Banner 
        emoji="🤣"
        title="Dad Joke Generator"
        subtitle="Ready for some top-tier humor? Click the button for a fresh dad joke, delivered by our groan-inducing AI."
      />

      <div className="flex justify-center">
        <button
          onClick={handleGenerateJoke}
          disabled={isLoading}
          className="flex items-center justify-center bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 duration-300 disabled:bg-brand-secondary disabled:cursor-not-allowed"
        >
          {isLoading ? <LoadingSpinner /> : 'Generate New Joke'}
        </button>
      </div>
      
      {error && <p className="text-center text-red-500">{error}</p>}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jokes.map((joke) => (
          <Card key={joke.id} className="flex flex-col">
            <p className="text-brand-secondary dark:text-slate-300 text-lg leading-relaxed flex-grow">"{joke.text}"</p>
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700 flex items-center justify-end space-x-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${joke.text}" #UniqueDadyJokes`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Twitter"
                title="Share on Twitter"
                className="text-gray-400 hover:text-sky-500 transition-colors"
              >
                <TwitterIcon className="h-5 w-5" />
              </a>

              <button
                onClick={() => handleCopy(`"${joke.text}"`, joke.id)}
                aria-label="Copy joke to clipboard"
                title="Copy joke"
                className="text-gray-400 hover:text-brand-primary transition-colors"
              >
                {copiedJokeId === joke.id ? (
                  <CheckIcon className="h-5 w-5 text-green-500" />
                ) : (
                  <CopyIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DadJokes;