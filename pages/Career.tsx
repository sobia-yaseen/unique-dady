import React, { useState, useEffect, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon } from '../components/Icon';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';

interface FAQItemProps {
  question: string;
  children: ReactNode;
  startOpen?: boolean;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, children, startOpen = false }) => {
  const [isOpen, setIsOpen] = useState(startOpen);

  return (
    <div className="border-b border-gray-200 dark:border-slate-700">
      <button
        className="flex justify-between items-center w-full py-4 text-left text-lg font-semibold text-brand-dark dark:text-brand-light"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-4 text-brand-secondary dark:text-slate-300 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
};

const Career: React.FC = () => {
  useEffect(() => {
    document.title = 'Work-Life Balance for Dads | Career & Finance Tips | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Master work-life balance with productivity tips for dads, remote work advice, and simple family finance guides. Build a successful career and a thriving family life.');
  }, []);
  
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the best time management tips for working dads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Use the 'Time Blocking' method to schedule specific blocks for work and family tasks in your calendar. 'Eat the Frog First' by tackling your most important task at the start of the day. And take a 15-minute 'Reset' between work and family time to decompress and switch modes."
        }
      },
      {
        "@type": "Question",
        "name": "How can I set better work-life boundaries?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Create a 'Hard Stop' for your workday by setting a specific time to log off and communicating it to your team. If you work from home, having a dedicated workspace creates a crucial psychological boundary between your job and your personal life."
        }
      },
      {
        "@type": "Question",
        "name": "What is the 50/30/20 budget rule for families?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The 50/30/20 rule is a simple budgeting framework. Allocate 50% of your after-tax income to Needs (housing, groceries), 30% to Wants (hobbies, dining out), and 20% to Savings & Debt Repayment. It's an easy way to gain control over your family's finances."
        }
      }
    ]
  };

  return (
    <>
      <StructuredData data={faqData} />
      <Banner 
        title="Balancing Work and Fatherhood in 2025"
        subtitle="Juggling a career and kids is the modern dad's ultimate challenge. This is your playbook for achieving a better work-life balance, with productivity tips for dads who want to be present and successful."
      />
      <div className="mb-12">
        <img 
          src="https://picsum.photos/seed/career-hero/1200/400" 
          alt="Dad working at a home office desk with his young child playing happily in the background." 
          className="rounded-xl shadow-lg w-full h-auto object-cover"
        />
      </div>
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto space-y-12">
        {/* Time Management Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">⏰ Time Management & Productivity</h2>
          <div className="space-y-2">
            <FAQItem question="The 'Time Blocking' Method for Dads" startOpen>
              <p>Instead of a long to-do list, schedule blocks of time for specific tasks in your calendar—both for work and family. For example: 9-11 AM: Deep Work on Project X. 5-6 PM: Phone-free playtime. This visual schedule helps you protect your time and reduces decision fatigue.</p>
            </FAQItem>
            <FAQItem question="Eat the Frog First">
              <p>Identify your most important (or most dreaded) task of the day and do it first. Getting it done provides a massive sense of accomplishment and momentum, making the rest of the day feel easier.</p>
            </FAQItem>
            <FAQItem question="The 15-Minute 'Reset'">
              <p>Between work and family time, take 15 minutes to decompress. Listen to a podcast, meditate, or just sit in your car in silence. This mental reset helps you switch from "work mode" to "dad mode" and be more present at home.</p>
            </FAQItem>
          </div>
        </section>

        {/* Boundaries Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🛡️ Family Boundaries</h2>
          <div className="space-y-2">
              <FAQItem question="How to Create a 'Hard Stop' for Your Workday">
                  <p>Set a specific time to end your workday and stick to it. Set an alarm if you have to. Communicate this boundary to your colleagues. A simple "I'm offline after 5:30 PM for family time, but will respond first thing in the morning" in your email signature or Slack status can work wonders.</p>
              </FAQItem>
              <FAQItem question="The Power of a Dedicated Workspace">
                  <p>Even if you're working remotely, having a dedicated space for work helps create a psychological boundary. When you're in that space, you're working. When you leave it, you're home. This is crucial for <span className="font-semibold">remote work for fathers</span> to avoid work bleeding into every hour.</p>
              </FAQItem>
          </div>
        </section>
        
        {/* Flexible Work Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">💡 Flexible Work Ideas</h2>
          <div className="space-y-2">
              <FAQItem question="How to Negotiate a More Flexible Schedule">
                  <p>Frame your request around productivity, not just convenience. For example: "I've noticed I'm most productive on deep work tasks in the morning. Could I shift my hours to 7:30 AM - 4:00 PM to better align with this and still be fully available during core hours?" Come with a plan, not just a problem.</p>
              </FAQItem>
              <FAQItem question="What is a 'Compressed Work Week'?">
                  <p>This involves working your full weekly hours in fewer days. For example, working four 10-hour days instead of five 8-hour days. This can give you a full extra day with your family, which is a massive win for <span className="font-semibold">work-life balance for dads</span>.</p>
              </FAQItem>
          </div>
        </section>

        {/* Family Finance Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">💰 Family Finance: Budgeting Made Simple</h2>
          <p className="text-brand-secondary dark:text-slate-300 mb-6">Mastering your money is a key part of reducing stress. Here are some simple <span className="font-semibold">family finance tips</span> and a guide to <span className="font-semibold">budgeting for dads</span>.</p>
          <div className="space-y-2">
              <FAQItem question="The 50/30/20 Budget Rule: A Dad's Guide">
                  <p>This is the easiest way to start. After-tax income is divided as follows:</p>
                  <ul className="list-disc pl-5 my-2">
                      <li><strong>50% for Needs:</strong> Mortgage/rent, utilities, groceries, transportation.</li>
                      <li><strong>30% for Wants:</strong> Hobbies, dining out, entertainment.</li>
                      <li><strong>20% for Savings & Debt Repayment:</strong> Retirement, emergency fund, paying off credit cards.</li>
                  </ul>
                  <p>Example: If your take-home pay is $5,000/month, that's $2,500 for needs, $1,500 for wants, and $1,000 for savings. It's a simple framework to see where your money is going.</p>
              </FAQItem>
              <FAQItem question="Top 3 Hacks for Saving Money for Families">
                  <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Automate Your Savings:</strong> Set up an automatic transfer to your savings account the day you get paid. You can't spend what you don't see.</li>
                      <li><strong>Meal Plan Weekly:</strong> Plan your meals for the week before you go grocery shopping. This drastically reduces impulse buys and food waste, saving you hundreds each month.</li>
                      <li><strong>The 'Subscription Audit':</strong> Once every three months, review all your recurring subscriptions (streaming, apps, etc.). Cancel anything you aren't using regularly.</li>
                  </ul>
              </FAQItem>
              <FAQItem question="Printable Checklist Idea">
                  <p>For a hands-on approach, create a one-page "Family Finance Check-In" sheet. Include sections for monthly income, fixed costs, savings goals, and a subscription list to review. Tack it on the fridge and have a 15-minute budget meeting with your partner once a month.</p>
              </FAQItem>
          </div>
        </section>

        {/* Real Stories Callout */}
        <div className="bg-brand-light/60 dark:bg-slate-800/60 p-6 rounded-lg text-center mt-12">
          <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2">Your Story Matters</h3>
          <p className="text-brand-secondary dark:text-slate-300 mb-4">How do you balance it all? Your experiences could help another dad who's struggling. Share your best tips or stories with us.</p>
          <Link to="/contact" className="font-bold text-brand-primary hover:underline">
            Share Your Story &rarr;
          </Link>
        </div>
      </div>
    </>
  );
};

export default Career;
