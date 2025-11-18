import React, { useState, useCallback, useEffect, ReactNode } from 'react';
import { DadTip } from '../types';
import { generateDadTip } from '../services/geminiService';
import Card from '../components/Card';
import { 
  TwitterIcon, 
  CopyIcon, 
  CheckIcon, 
  UsersIcon, 
  HealthIcon, 
  LifestyleIcon, 
  HumorIcon 
} from '../components/Icon';
import Banner from '../components/Banner';
import { INITIAL_TIPS } from '../data/tips';

const TIP_CATEGORIES: { name: string; icon: ReactNode; color: string }[] = [
    { name: 'Parenting', icon: <UsersIcon className="w-6 h-6" />, color: 'cyan' },
    { name: 'Health', icon: <HealthIcon className="w-6 h-6" />, color: 'emerald' },
    { name: 'Lifestyle', icon: <LifestyleIcon className="w-6 h-6" />, color: 'amber' },
    { name: 'Humor', icon: <HumorIcon className="w-6 h-6" />, color: 'rose' },
];

const quickWisdom = [
  {
    category: 'Parenting',
    color: 'cyan',
    icon: <UsersIcon className="w-8 h-8 mx-auto text-cyan-500" />,
    tips: [
      "Connect before you correct.",
      "Be a thermostat, not a thermometer.",
      "Apologize when you're wrong.",
      "Praise the effort, not just the result.",
      "Your actions are their blueprint.",
      "Listen to the small stuff, so they'll tell you the big stuff.",
      "Be the calm in their storm.",
      "Be the dad you needed when you were a kid.",
      "Read to them every night, even when they're 'too old'.",
      "Acknowledge the feeling, not the behavior.",
      "Model the behavior you want to see."
    ],
  },
  {
    category: 'Health',
    color: 'emerald',
    icon: <HealthIcon className="w-8 h-8 mx-auto text-emerald-500" />,
    tips: [
      "Hydration is your simplest energy booster.",
      "Prioritize rest, not just sleep.",
      "Schedule 30 mins a week for a hobby.",
      "Model healthy habits; don't just preach them.",
      "A family walk after dinner is a win-win.",
      "Stretch for 5 minutes every morning. Your future self will thank you.",
      "Trade one coffee for a large glass of water.",
      "Find exercise you don't hate; it's the only kind you'll stick with.",
      "Lead by example: eat your veggies with them.",
      "Your mental health is not a luxury.",
      "Take the stairs. It always counts."
    ],
  },
  {
    category: 'Lifestyle',
    color: 'amber',
    icon: <LifestyleIcon className="w-8 h-8 mx-auto text-amber-500" />,
    tips: [
        "Automate and delegate what you can.",
        "A 15-minute 'reset' between work and family time is a game-changer.",
        "Create and defend family traditions.",
        "Build a 'go bag' for the car. You'll thank yourself later.",
        "Master one simple, impressive meal.",
        "The Sunday evening 'reset' saves Monday morning sanity.",
        "Take more videos. Photos are great, but videos capture their little voices.",
        "Keep a multi-tool in your car. You'll be a hero one day.",
        "Date nights are not a luxury; they are vital maintenance.",
        "Prep tomorrow's coffee tonight. Future you is grateful.",
        "Charge your phone away from your bed."
    ],
  },
  {
    category: 'Humor',
    color: 'rose',
    icon: <HumorIcon className="w-8 h-8 mx-auto text-rose-500" />,
    tips: [
        "Embrace the groan. It means the joke is working.",
        "Confidence is key to a good dad joke delivery.",
        "Your audience is legally required to love you.",
        "The goal of a dad joke is the groan, not the laugh.",
        "Never pass up an opportunity for a bad pun.",
        "Never underestimate the power of a ridiculous dance.",
        "When in doubt, blame the dog.",
        "If you're not embarrassing your kids, you're not trying hard enough.",
        "A well-timed, terrible pun is a masterpiece.",
        "If you're not getting an eye-roll, try harder.",
        "Master the art of the terrible pun."
    ],
  },
];

const LoadingSpinner: React.FC = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

const Tips: React.FC = () => {
  const [tips, setTips] = useState<DadTip[]>(INITIAL_TIPS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedTipId, setCopiedTipId] = useState<number | null>(null);
  const [copyStatusMessage, setCopyStatusMessage] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>(TIP_CATEGORIES[0].name);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  useEffect(() => {
    document.title = "Dad's Wisdom Generator | Unique Dady";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Need instant dad wisdom? Generate unique, witty, and insightful tips for modern fathers with our AI-powered tool. A fresh take on fatherhood is just a click away.");
  }, []);

  const handleGenerateTip = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newTipText = await generateDadTip(selectedCategory);
      const newTip: DadTip = {
        id: Date.now(),
        text: newTipText,
        category: selectedCategory,
      };
      setTips(prevTips => [newTip, ...prevTips]);
    } catch (err) {
      setError("Failed to fetch a new tip. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory]);

  const handleCopy = (textToCopy: string, tipId: number) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedTipId(tipId);
      setCopyStatusMessage('Tip copied to clipboard!');
      setTimeout(() => {
        setCopiedTipId(null);
        setCopyStatusMessage('');
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      setCopyStatusMessage('Failed to copy tip.');
       setTimeout(() => {
        setCopyStatusMessage('');
      }, 2000);
    });
  };
  
  const getCategoryColorClasses = (categoryName?: string) => {
    const category = TIP_CATEGORIES.find(c => c.name === categoryName);
    if (!category) return 'bg-gray-200 text-gray-800';
    switch (category.color) {
      case 'cyan': return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300';
      case 'emerald': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
      case 'amber': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300';
      case 'rose': return 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const filteredTips = filterCategory === 'All' ? tips : tips.filter(tip => tip.category === filterCategory);

  return (
    <div className="space-y-12">
      <Banner 
        emoji="💡"
        title="Dad's Wisdom Generator"
        subtitle="Need a flash of inspiration or a good laugh? Select a category, then click the button for a fresh piece of dad wisdom, powered by Gemini."
      />

      {/* Quick Wisdom Section */}
      <div className="bg-white dark:bg-brand-dark rounded-xl shadow-md p-6">
        <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-6">Quick Wisdom</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickWisdom.map((item) => (
            <div key={item.category} className={`bg-${item.color}-50 dark:bg-${item.color}-900/20 p-4 rounded-lg border border-${item.color}-200 dark:border-${item.color}-800`}>
              <div className="text-center">
                {item.icon}
                <h3 className={`text-xl font-bold text-${item.color}-700 dark:text-${item.color}-300 mt-2`}>{item.category}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-brand-secondary dark:text-slate-300 list-disc list-inside">
                {item.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>


      <div aria-live="polite" className="sr-only">
        {copyStatusMessage}
      </div>
      
      <div className="bg-white dark:bg-brand-dark rounded-xl shadow-md p-6 space-y-6">
        <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-6">AI-Powered Tip Generator</h2>
        <div>
          <h3 className="text-lg font-bold text-brand-dark dark:text-brand-light mb-3 text-center">1. Choose a Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TIP_CATEGORIES.map(category => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedCategory === category.name 
                    ? `border-${category.color}-500 bg-${category.color}-50 dark:bg-${category.color}-900/30 ring-2 ring-${category.color}-500` 
                    : 'border-gray-200 dark:border-slate-700 hover:border-brand-primary dark:hover:border-brand-primary'
                }`}
              >
                {category.icon}
                <span className="font-semibold text-brand-secondary dark:text-slate-300">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
            <h3 className="text-lg font-bold text-brand-dark dark:text-brand-light mb-3 text-center">2. Get Your Tip</h3>
            <button
              onClick={handleGenerateTip}
              disabled={isLoading}
              className="flex items-center justify-center bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-transform transform hover:scale-105 duration-300 disabled:bg-brand-secondary disabled:cursor-not-allowed"
            >
              {isLoading ? <LoadingSpinner /> : `Generate ${selectedCategory} Tip`}
            </button>
        </div>
      </div>
      
      {error && <p className="text-center text-red-500">{error}</p>}

      <div>
        <div className="flex flex-wrap justify-center items-center gap-2 mb-6 border-b border-gray-200 dark:border-slate-700 pb-4">
          <span className="font-semibold text-brand-secondary dark:text-slate-300 mr-2">Filter:</span>
          <button
            onClick={() => setFilterCategory('All')}
            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${filterCategory === 'All' ? 'bg-brand-primary text-white' : 'bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600'}`}
          >
            All Tips ({tips.length})
          </button>
          {TIP_CATEGORIES.map(category => (
            <button
              key={category.name}
              onClick={() => setFilterCategory(category.name)}
              className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${filterCategory === category.name ? `bg-${category.color}-500 text-white` : 'bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600'}`}
            >
              {category.name} ({tips.filter(t => t.category === category.name).length})
            </button>
          ))}
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTips.map((tip) => (
            <Card key={tip.id} className="flex flex-col">
              <div className="flex-grow">
                {tip.category && <span className={`text-xs font-semibold px-2 py-1 rounded-full mb-3 inline-block ${getCategoryColorClasses(tip.category)}`}>
                  {tip.category}
                </span>}
                <p className="text-brand-secondary dark:text-slate-300 text-lg leading-relaxed">"{tip.text}"</p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700 flex items-center justify-end space-x-3">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${tip.text}" #UniqueDadyTips`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Twitter"
                  title="Share on Twitter"
                  className="text-gray-400 hover:text-sky-500 transition-colors"
                >
                  <TwitterIcon className="h-5 w-5" />
                </a>

                <button
                  onClick={() => handleCopy(`"${tip.text}"`, tip.id)}
                  aria-label="Copy tip to clipboard"
                  title="Copy tip"
                  className="text-gray-400 hover:text-brand-primary transition-colors"
                >
                  {copiedTipId === tip.id ? (
                    <CheckIcon className="h-5 w-5 text-green-500" />
                  ) : (
                    <CopyIcon className="h-5 w-5" />
                  )}
                </button>
              </div>
            </Card>
          ))}
        </div>
         {filteredTips.length === 0 && (
          <div className="text-center py-10">
            <p className="text-brand-secondary dark:text-slate-400">No tips in this category yet. Try generating some!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tips;