import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QUIZZES } from '../data/quizzes';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';
import { SparklesIcon, CheckIcon, BookOpenIcon } from '../components/Icon';

const Quizzes: React.FC = () => {
  useEffect(() => {
    document.title = 'Parenting Quizzes | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Test your fatherhood knowledge with our fun and interactive parenting quizzes. From dad jokes to toddler trivia, find a fun challenge!');
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": QUIZZES.map((quiz, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://uniquedady.com/#/quiz/${quiz.slug}`,
      "name": quiz.title,
    })),
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="space-y-12">
        <Banner 
          title="Parenting & Dad-Life Quizzes"
          subtitle="Think you've got what it takes? Test your knowledge with our fun and interactive quizzes. Choose your challenge below and see how you stack up!"
        />

        {/* Why Take a Quiz Section */}
        <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 rounded-xl shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <SparklesIcon className="w-10 h-10 text-brand-primary mb-3" />
              <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light">Just for Fun</h3>
              <p className="text-brand-secondary dark:text-slate-300 mt-1">Take a break and have a laugh with our lighthearted quizzes.</p>
            </div>
            <div className="flex flex-col items-center">
              <CheckIcon className="w-10 h-10 text-emerald-500 mb-3" />
              <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light">Test Your Knowledge</h3>
              <p className="text-brand-secondary dark:text-slate-300 mt-1">See how your dad skills stack up against our trickiest questions.</p>
            </div>
            <div className="flex flex-col items-center">
              <BookOpenIcon className="w-10 h-10 text-amber-500 mb-3" />
              <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light">Learn Something New</h3>
              <p className="text-brand-secondary dark:text-slate-300 mt-1">Each quiz comes with explanations to help you learn along the way.</p>
            </div>
          </div>
        </div>

        {QUIZZES.length === 0 ? (
          <p className="text-center text-brand-secondary dark:text-slate-300 py-10">No quizzes available yet. Check back soon!</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {QUIZZES.map(quiz => (
              <Link to={`/quiz/${quiz.slug}`} key={quiz.slug} className="group block bg-white dark:bg-brand-dark rounded-xl shadow-lg dark:border dark:border-slate-700 overflow-hidden transform hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl hover:border-brand-primary/50 dark:hover:border-brand-primary">
                <div className="h-full flex flex-col">
                  <div className="overflow-hidden">
                    <img src={quiz.image} alt={quiz.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex-grow">
                      <p className="text-4xl mb-4">{quiz.emoji}</p>
                      <h2 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2 transition-colors duration-300 group-hover:text-brand-primary dark:group-hover:text-cyan-400">{quiz.title}</h2>
                      <p className="text-brand-secondary dark:text-slate-300">{quiz.description}</p>
                    </div>
                    <div className="mt-6">
                      <div className="inline-flex items-center gap-2 bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary font-bold py-2 px-5 rounded-full group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                        <span>Start Quiz</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Quizzes;