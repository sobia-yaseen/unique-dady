import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { ARTICLES } from '../data/articles';
import { STORIES } from '../data/stories';
import { PODCAST_EPISODES } from '../data/podcast';
import { QuoteIcon, CheckIcon, SparklesIcon } from '../components/Icon';
import StructuredData from '../components/StructuredData';

const testimonials = [
  {
    text: "This site is my go-to for a quick laugh and some genuinely useful advice. It's like having a seasoned dad friend in my pocket.",
    name: "Mark T.",
    location: "Austin, TX",
  },
  {
    text: "Finally, a dad resource that doesn't feel like it's from the 1950s. It’s modern, funny, and supportive. Highly recommend.",
    name: "Kevin S.",
    location: "San Francisco, CA",
  },
];

const Home: React.FC = () => {
  useEffect(() => {
    document.title = 'Unique Dady | Fatherhood Tips & New Dad Advice for 2025';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Unlock modern fatherhood with Unique Dady. Get practical tips, expert advice for new dads, and join a community sharing real stories and support. Your 2025 guide to being a great dad.');
  }, []);
  
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "url": "https://uniquedady.com",
        "name": "Unique Dady",
        "description": "A unique website for dads, offering tips, insights, and community support. Powered by Gemini.",
        "publisher": {
          "@type": "Organization",
          "name": "Unique Dady",
          "logo": {
            "@type": "ImageObject",
            "url": "https://uniquedady.com/logo.png"
          }
        }
      },
      {
        "@type": "Organization",
        "name": "Unique Dady",
        "url": "https://uniquedady.com",
        "logo": "https://uniquedady.com/logo.png",
        "sameAs": [
          "https://twitter.com/uniquedady",
          "https://github.com/uniquedady"
        ]
      }
    ]
  };


  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thanks for subscribing!');
  };

  const featuredArticles = ARTICLES.slice(0, 3);
  const latestStory = STORIES[0];
  const featuredPodcast = PODCAST_EPISODES[0];

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="space-y-16 md:space-y-24">
        {/* Hero Section */}
        <div className="relative bg-brand-dark text-white rounded-xl shadow-lg overflow-hidden">
          <img
            src="https://picsum.photos/seed/dady-hero/1200/500"
            alt="Father and child silhouetted against a bright sunset, symbolizing modern fatherhood."
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="relative p-8 md:p-16 text-center">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Navigating Modern Fatherhood, Together.
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Real Dads. Real Stories. Real Support. The ultimate dad blog for 2025, packed with new dad advice, fatherhood tips, and a community that gets it.
            </p>
            <Link
              to="/parenting"
              className="bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 duration-300 text-lg shadow-lg"
            >
              Explore Parenting Guides
            </Link>
          </div>
        </div>

        {/* Featured Areas */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white dark:bg-brand-dark p-8 rounded-xl shadow-lg dark:border dark:border-slate-700">
            <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-3">Smarter Parenting, Not Harder</h3>
            <p className="text-brand-secondary dark:text-slate-300 mb-4">
              From taming tantrums to building pillow forts, get practical <span className="font-semibold">fatherhood tips</span> and strategies that actually work.
            </p>
            <Link to="/parenting" className="font-bold text-brand-primary hover:underline">
              Get Parenting Guides &rarr;
            </Link>
          </div>
          <div className="bg-white dark:bg-brand-dark p-8 rounded-xl shadow-lg dark:border dark:border-slate-700">
            <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-3">Dad Bod & Beyond</h3>
            <p className="text-brand-secondary dark:text-slate-300 mb-4">
              You can't pour from an empty cup. Explore tips on mental health, fitness, and nutrition to keep you energized and present for your family.
            </p>
            <Link to="/health" className="font-bold text-brand-primary hover:underline">
              Focus on Health &rarr;
            </Link>
          </div>
          <div className="bg-white dark:bg-brand-dark p-8 rounded-xl shadow-lg dark:border dark:border-slate-700">
            <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-3">Master the Juggle</h3>
            <p className="text-brand-secondary dark:text-slate-300 mb-4">
              Juggling a career and family is the ultimate challenge. Find expert advice on managing your time, staying productive, and being the hero at home *and* at work.
            </p>
            <Link to="/career" className="font-bold text-brand-primary hover:underline">
              Find Your Balance &rarr;
            </Link>
          </div>
        </div>
        
        {/* Why Unique Dady Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center bg-white dark:bg-brand-dark p-8 md:p-12 rounded-xl shadow-lg dark:border dark:border-slate-700">
          <div>
              <img 
                  src="https://picsum.photos/seed/family/600/400" 
                  alt="Smiling dad piggybacking his happy daughter in a park."
                  className="rounded-lg shadow-md w-full h-auto object-cover"
              />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-brand-primary">More Than Just a Dad Blog</h2>
            <p className="text-brand-secondary dark:text-slate-300 leading-relaxed">
              We get it. You're busy. You need advice that's practical, relatable, and maybe even a little fun. Here's what makes us different:
            </p>
            <ul className="space-y-3 pt-2">
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 text-green-500 mr-3 shrink-0" />
                <span><strong>Instant, AI-Powered Wisdom:</strong> Get fresh tips and jokes from our Gemini-powered generators whenever you need a spark of inspiration.</span>
              </li>
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 text-green-500 mr-3 shrink-0" />
                <span><strong>Real Stories from Real Dads:</strong> Our community blog is a space for authentic, honest stories about the ups and downs of fatherhood.</span>
              </li>
              <li className="flex items-start">
                <CheckIcon className="w-6 h-6 text-green-500 mr-3 shrink-0" />
                <span><strong>Expert-Backed Guides:</strong> We tackle the tough stuff—from mental health to family finances—with in-depth, actionable guides.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Tools Section */}
        <div>
          <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-10">Get Interactive</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
              <Card className="h-full flex flex-col justify-between">
                  <div>
                      <SparklesIcon className="w-12 h-12 mx-auto text-brand-primary mb-4" />
                      <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-3">Dad Tips Generator</h3>
                      <p className="text-brand-secondary dark:text-slate-300 mb-4">Instant wisdom at the click of a button. Get fresh, AI-powered tips for any parenting situation.</p>
                  </div>
                  <Link to="/tips" className="font-bold text-brand-primary hover:underline mt-4">Generate a Tip &rarr;</Link>
              </Card>
              <Card className="h-full flex flex-col justify-between">
                  <div>
                      <SparklesIcon className="w-12 h-12 mx-auto text-brand-primary mb-4" />
                      <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-3">Dad Jokes Generator</h3>
                      <p className="text-brand-secondary dark:text-slate-300 mb-4">Need a new groan-worthy joke? Our AI is trained in the sacred art of dad humor.</p>
                  </div>
                  <Link to="/dad-jokes" className="font-bold text-brand-primary hover:underline mt-4">Get a Joke &rarr;</Link>
              </Card>
              <Card className="h-full flex flex-col justify-between">
                  <div>
                      <SparklesIcon className="w-12 h-12 mx-auto text-brand-primary mb-4" />
                      <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-3">Parenting Quizzes</h3>
                      <p className="text-brand-secondary dark:text-slate-300 mb-4">Test your knowledge, from toddler trivia to dad joke mastery, with our fun quizzes.</p>
                  </div>
                  <Link to="/quizzes" className="font-bold text-brand-primary hover:underline mt-4">Take a Quiz &rarr;</Link>
              </Card>
          </div>
        </div>
        
        {/* Featured Articles */}
        <div>
          <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-10">Fresh From The Blog</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.map(article => (
              <Link to={`/article/${article.slug}`} key={article.slug} className="block">
                <Card className="h-full flex flex-col">
                  <div className="flex-grow">
                    <p className="text-4xl mb-4">{article.emoji}</p>
                    <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2">{article.title}</h3>
                    <p className="text-brand-secondary dark:text-slate-300">{article.summary}</p>
                  </div>
                  <div className="mt-4">
                    <span className="text-brand-primary font-semibold">Read More &rarr;</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/articles" className="bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 duration-300">
              Explore All Articles
            </Link>
          </div>
        </div>
        
        {/* Wisdom from the Trenches */}
        <div>
            <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-10">Wisdom from the Trenches</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <Card className="h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light mb-3">On Supporting Your Partner</h3>
                      <p className="text-brand-secondary dark:text-slate-300">"Your #1 job is to be a teammate. Take initiative—don't wait to be asked. Change diapers, do the laundry, handle a feeding..."</p>
                    </div>
                    <Link to="/parenting" className="font-bold text-brand-primary hover:underline mt-4 inline-block">More Parenting Tips &rarr;</Link>
                </Card>
                <Card className="h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light mb-3">On Dad Fitness</h3>
                      <p className="text-brand-secondary dark:text-slate-300">"This home fitness routine requires zero equipment and can be done in 20-30 minutes. The goal is consistency, not intensity."</p>
                    </div>
                    <Link to="/health" className="font-bold text-brand-primary hover:underline mt-4 inline-block">Get the Fitness Plan &rarr;</Link>
                </Card>
                <Card className="h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light mb-3">On Work-Life Balance</h3>
                      <p className="text-brand-secondary dark:text-slate-300">"Set a specific time to end your workday and stick to it. A simple 'I'm offline after 5:30 PM for family time' in your signature can work wonders."</p>
                    </div>
                    <Link to="/career" className="font-bold text-brand-primary hover:underline mt-4 inline-block">Find Your Balance &rarr;</Link>
                </Card>
            </div>
        </div>

        {/* Share Your Story CTA */}
        <div className="bg-brand-dark text-white rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-3">You've Got a Story to Tell</h2>
          <p className="max-w-xl mx-auto text-gray-300 mb-6">
            The best wisdom comes from experience. Your stories of triumph, failure, and hilarious chaos are what make this community special. Share your journey and help another dad on his.
          </p>
          <Link
            to="/contact"
            className="bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 duration-300 text-lg"
          >
            Submit Your Story
          </Link>
        </div>
        
        {/* From Our Community */}
        <div>
            <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-10">From Our Community</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {latestStory && (
                    <Link to={`/story/${latestStory.slug}`} className="block">
                        <Card className="h-full flex flex-col justify-between">
                          <div>
                            <span className="text-sm font-semibold text-brand-primary">LATEST STORY</span>
                            <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mt-2 mb-3">{latestStory.title}</h3>
                            <p className="text-brand-secondary dark:text-slate-300 italic mb-4">"{latestStory.excerpt}"</p>
                          </div>
                          <span className="font-bold text-brand-primary hover:underline mt-4">Read the Story &rarr;</span>
                        </Card>
                    </Link>
                )}
                {featuredPodcast && (
                    <Link to="/podcast" className="block">
                        <Card className="h-full flex flex-col justify-between">
                          <div>
                            <span className="text-sm font-semibold text-brand-primary">UPCOMING ON THE PODCAST</span>
                            <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mt-2 mb-3">{featuredPodcast.title}</h3>
                            <p className="text-brand-secondary dark:text-slate-300 mb-4">{featuredPodcast.description}</p>
                          </div>
                          <span className="font-bold text-brand-primary hover:underline mt-4">More Episodes &rarr;</span>
                        </Card>
                    </Link>
                )}
            </div>
        </div>

        {/* Testimonials Section */}
        <div>
            <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-10">What Dads Are Saying</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="bg-brand-light/50 dark:bg-slate-800/50">
                      <QuoteIcon className="w-8 h-8 text-brand-primary/50 mb-4" />
                      <p className="text-brand-secondary dark:text-slate-300 italic mb-6">"{testimonial.text}"</p>
                      <footer className="text-right">
                          <p className="font-bold text-brand-dark dark:text-brand-light">{testimonial.name}</p>
                          <p className="text-sm text-brand-secondary/80 dark:text-slate-400">{testimonial.location}</p>
                      </footer>
                  </Card>
                ))}
            </div>
        </div>

        {/* Newsletter CTA */}
        <div className="bg-brand-dark text-white rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-3">Join the Unique Dady Crew</h2>
          <p className="max-w-xl mx-auto text-gray-300 mb-6">
            Get our best <span className="font-semibold">fatherhood tips</span>, <span className="font-semibold">new dad advice</span>, and exclusive content delivered straight to your inbox. No spam, just solid support.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <label htmlFor="email-address" className="sr-only">Email address</label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full px-4 py-3 rounded-md text-brand-dark border-transparent focus:ring-2 focus:ring-brand-primary focus:outline-none dark:bg-slate-800 dark:text-white dark:placeholder-slate-400"
              placeholder="Enter your email"
            />
            <button
              type="submit"
              className="bg-brand-primary text-white font-bold py-3 px-6 rounded-md hover:bg-cyan-600 transition-colors duration-300 whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Home;
