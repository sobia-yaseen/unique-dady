import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QUIZZES } from '../data/quizzes';
import Banner from '../components/Banner';
import { RefreshIcon, CheckIcon, CloseIcon } from '../components/Icon';
import StructuredData from '../components/StructuredData';
import { QuizQuestion } from '../types';
import ShareButtons from '../components/ShareButtons';

// A more robust shuffling algorithm (Fisher-Yates)
const shuffleArray = (array: QuizQuestion[]): QuizQuestion[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const QuizDetail: React.FC = () => {
  const { quizSlug } = useParams<{ quizSlug: string }>();
  const quiz = QUIZZES.find(q => q.slug === quizSlug);

  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }

    if (quiz) {
      document.title = `${quiz.title} | Unique Dady`;
      meta.setAttribute('content', quiz.description);
      // Reset and shuffle questions when the quiz changes
      resetQuiz();
    } else {
      document.title = 'Quiz Not Found | Unique Dady';
      meta.setAttribute('content', "Sorry, we couldn't find the quiz you're looking for.");
    }
  }, [quiz]);
  
  const resetQuiz = () => {
    if (quiz) {
      // Use the improved shuffle function
      setShuffledQuestions(shuffleArray(quiz.questions));
    }
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowResults(false);
  };

  const handleAnswerClick = (optionIndex: number) => {
    if (isAnswered) return;

    setSelectedOption(optionIndex);
    setIsAnswered(true);

    if (shuffledQuestions[currentQuestionIndex].options[optionIndex].isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
  };

  const handleNextClick = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  if (!quiz) {
    return (
      <div className="text-center py-20">
        <Banner 
          title="Quiz Not Found"
          subtitle="Sorry, we couldn't find that quiz. Maybe it's hiding with the TV remote?"
        />
        <Link to="/quizzes" className="mt-6 inline-block bg-brand-primary text-white font-bold py-3 px-6 rounded-full hover:bg-cyan-600 transition-colors">
          Back to All Quizzes
        </Link>
      </div>
    );
  }

  // Guard against rendering before questions are shuffled and state is ready
  if (shuffledQuestions.length === 0) {
    return null; 
  }
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    "name": quiz.title,
    "description": quiz.description,
    "image": quiz.image,
    "hasPart": quiz.questions.map(q => {
      const correctAnswer = q.options.find(opt => opt.isCorrect);
      return {
        "@type": "Question",
        "name": q.questionText,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": correctAnswer?.text
        },
        "suggestedAnswer": q.options.map(opt => ({
          "@type": "Answer",
          "text": opt.text
        }))
      };
    })
  };

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  
  const getResult = () => {
    const percentage = (score / shuffledQuestions.length) * 100;
    return quiz.results.find(result => percentage >= result.scoreRange[0] && percentage <= result.scoreRange[1]);
  };
  
  const result = getResult();
  const shareTitle = result ? `I scored ${score}/${shuffledQuestions.length} and got "${result.title}" on the "${quiz.title}" quiz! Try it yourself!` : `I just took the "${quiz.title}" quiz on Unique Dady!`;


  return (
    <div className="max-w-3xl mx-auto">
      {quiz && <StructuredData data={structuredData} />}
      <Banner 
        emoji={quiz.emoji}
        title={quiz.title}
        subtitle={!showResults ? `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}` : 'Here are your results!'}
      />
      
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-6 md:p-10 rounded-xl shadow-lg">
        {!showResults ? (
          <div>
            <div className="mb-6">
              <div className="bg-gray-200 dark:bg-slate-700 rounded-full h-2.5">
                <div 
                  className="bg-brand-primary h-2.5 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${((currentQuestionIndex + 1) / shuffledQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-6">{currentQuestion.questionText}</h2>
            <div className="space-y-4">
              {currentQuestion.options.map((option, index) => {
                const isCorrect = option.isCorrect;
                const isSelected = selectedOption === index;
                
                let buttonClasses = 'w-full text-left p-4 border-2 rounded-lg transition-all duration-200 flex justify-between items-center font-medium';

                if (isAnswered) {
                  buttonClasses += ' cursor-not-allowed';
                  if (isCorrect) {
                    buttonClasses += ' bg-green-100 border-green-500 text-green-800 font-bold dark:bg-green-900/40 dark:border-green-600 dark:text-green-300';
                  } else if (isSelected && !isCorrect) {
                    buttonClasses += ' bg-red-100 border-red-500 text-red-800 dark:bg-red-900/40 dark:border-red-600 dark:text-red-300';
                  } else {
                    buttonClasses += ' border-gray-200 bg-gray-50 opacity-60 dark:border-slate-700 dark:bg-slate-800';
                  }
                } else {
                  buttonClasses += ' border-gray-300 hover:border-brand-primary hover:bg-cyan-50 transform hover:scale-102 dark:border-slate-600 dark:hover:border-brand-primary dark:hover:bg-slate-700';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerClick(index)}
                    disabled={isAnswered}
                    className={buttonClasses}
                  >
                    <span>{option.text}</span>
                    {isAnswered && isCorrect && <CheckIcon className="w-6 h-6 text-green-600" />}
                    {isAnswered && isSelected && !isCorrect && <CloseIcon className="w-6 h-6 text-red-600" />}
                  </button>
                );
              })}
            </div>
            
            {isAnswered && (
              <div className="mt-6 text-center">
                <p className="text-sm text-brand-secondary dark:text-slate-300 p-4 bg-gray-50 dark:bg-slate-800 rounded-md">{currentQuestion.explanation}</p>
                <button
                  onClick={handleNextClick}
                  className="mt-6 bg-brand-primary text-white font-bold py-3 px-10 rounded-full hover:bg-cyan-600 transition-colors duration-300"
                >
                  {currentQuestionIndex < shuffledQuestions.length - 1 ? 'Next Question' : 'See Results'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light">You scored {score} out of {shuffledQuestions.length}!</h2>
            {result && (
              <div className="mt-8 p-6 bg-brand-light/50 dark:bg-slate-800/50 rounded-lg border border-brand-primary/20 dark:border-brand-primary/40">
                <h3 className="text-4xl font-bold text-brand-primary">{result.title}</h3>
                <p className="text-brand-secondary dark:text-slate-300 leading-relaxed mt-4 max-w-xl mx-auto">{result.description}</p>
                {result.link && (
                  <Link to={result.link.path} className="mt-6 inline-block font-bold text-brand-primary hover:underline">
                    {result.link.text} &rarr;
                  </Link>
                )}
              </div>
            )}

            <ShareButtons 
              title={shareTitle} 
              url={window.location.href} 
              text="See if you can beat my score on this Unique Dady quiz!" 
            />
            
            <button
              onClick={resetQuiz}
              className="mt-10 flex items-center justify-center gap-2 mx-auto bg-brand-dark text-white font-bold py-3 px-8 rounded-full hover:bg-slate-700 transition-colors duration-300"
            >
              <RefreshIcon className="w-5 h-5" />
              <span>Try Again</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizDetail;