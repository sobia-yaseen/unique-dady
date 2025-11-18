import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PODCAST_EPISODES } from '../data/podcast';
import { SpotifyIcon, YouTubeIcon } from '../components/Icon';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';

const Podcast: React.FC = () => {
  useEffect(() => {
    document.title = 'The Unique Dady Podcast | Real Fatherhood Discussions | Dad Podcast';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Tune into the Real Talk with Unique Dady podcast. Get authentic fatherhood discussions, expert interviews, and modern dads\' stories. Your new favorite dad podcast for 2025.');
  }, []);
  
  const seriesStructuredData = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "name": "Real Talk with Unique Dady",
    "description": "Your new favorite dad podcast. We're cutting through the noise to have real fatherhood discussions with experts, authors, and everyday dads. Expect honest, practical, and inspiring conversations.",
    "url": "https://uniquedady.com/#/podcast",
    "image": "https://picsum.photos/seed/podcast-cover/300/300"
  };

  return (
    <>
      <StructuredData data={seriesStructuredData} />
      <div className="space-y-12">
        <Banner 
          emoji="🎙️"
          title="Real Talk with Unique Dady"
          subtitle="Your new favorite dad podcast. We're cutting through the noise to have real fatherhood discussions with experts, authors, and everyday dads. Expect honest, practical, and inspiring conversations."
        />
        
        <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 rounded-xl shadow-lg flex flex-col md:flex-row justify-center items-center gap-8">
          <img 
            src="https://picsum.photos/seed/podcast-cover/300/300" 
            alt="Official podcast cover art for Real Talk with Unique Dady, featuring a microphone and modern design." 
            className="rounded-lg shadow-md w-48 h-48 md:w-56 md:h-56 object-cover flex-shrink-0"
          />
          <div className="flex flex-col gap-4 w-full sm:w-auto">
            <a href="#" className="flex items-center gap-2 bg-green-500 text-white font-bold py-3 px-6 rounded-full hover:bg-green-600 transition-colors duration-300 justify-center">
              <SpotifyIcon className="w-6 h-6" />
              <span>Listen on Spotify</span>
            </a>
            <a href="#" className="flex items-center gap-2 bg-red-600 text-white font-bold py-3 px-6 rounded-full hover:bg-red-700 transition-colors duration-300 justify-center">
              <YouTubeIcon className="w-6 h-6" />
              <span>Watch on YouTube</span>
            </a>
          </div>
        </div>
        
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center">Upcoming Episodes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PODCAST_EPISODES.map((episode) => {
              const episodeStructuredData = {
                "@context": "https://schema.org",
                "@type": "PodcastEpisode",
                "partOfSeries": {
                  "@type": "PodcastSeries",
                  "name": "Real Talk with Unique Dady",
                  "url": "https://uniquedady.com/#/podcast"
                },
                "name": episode.title,
                "description": episode.description,
                "datePublished": new Date(episode.releaseDate.replace('Coming ', '')).toISOString(),
                "episodeNumber": PODCAST_EPISODES.indexOf(episode) + 1,
                "author": {
                  "@type": "Person",
                  "name": episode.guest
                }
              };

              return (
              <div key={episode.title} className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 rounded-xl shadow-lg p-6 flex flex-col">
                <StructuredData data={episodeStructuredData} />
                <p className="text-sm font-semibold text-brand-primary">{episode.releaseDate}</p>
                <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light mt-2">{episode.title}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">with <span className="font-semibold">{episode.guest}</span></p>
                <p className="text-brand-secondary dark:text-slate-300 text-sm leading-relaxed flex-grow mt-4">{episode.description}</p>
                <div className="mt-4">
                  <span className="inline-block bg-brand-light dark:bg-slate-700 text-brand-secondary dark:text-slate-300 text-xs font-semibold px-2 py-1 rounded-full">
                    Topic: {episode.topic}
                  </span>
                </div>
              </div>
              );
            })}
          </div>
        </div>

        <div className="bg-brand-dark text-white rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-3">Have a Topic or Guest Idea?</h2>
          <p className="max-w-xl mx-auto text-gray-300 mb-6">
            This show is for you. If there's a topic you're dying to hear about or a guest you think we should feature, we want to know. Help us shape the conversation.
          </p>
          <Link
            to="/contact"
            className="bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 duration-300 text-lg"
          >
            Share Your Ideas
          </Link>
        </div>
      </div>
    </>
  );
};

export default Podcast;
