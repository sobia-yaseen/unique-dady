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

const FamilyLife: React.FC = () => {
  useEffect(() => {
    document.title = 'Family Life & Relationships | Communication & Home Organization | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Strengthen your family life with expert advice on relationships, communication, and home organization. Discover tips for modern family life and creating lasting traditions.');
  }, []);
  
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How can families stay organized?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Implement a '10-Minute Tidy' rule each evening where everyone helps clean up. Create a central family 'Command Center' with a calendar and important papers. Use a toy rotation system to reduce clutter by storing half the toys and swapping them out monthly."
        }
      },
      {
        "@type": "Question",
        "name": "How can I improve communication with my partner after having kids?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Schedule a weekly 15-minute 'check-in' to talk about non-kid topics. Focus on how you can support each other. When arguing, attack the problem, not the person, and use 'I feel...' statements. It's okay to take a break during a heated discussion to cool down."
        }
      },
      {
        "@type": "Question",
        "name": "Why are family traditions important?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Traditions create a sense of identity, stability, and belonging for children. These shared rituals, like Pancake Saturdays or a special dinner routine, become the core of childhood memories and strengthen family bonds."
        }
      }
    ]
  };

  return (
    <>
      <StructuredData data={faqData} />
      <Banner 
        title="Building a Thriving Family Life"
        subtitle="A strong family is built on communication, teamwork, and patience. This is your hub for actionable family relationship advice to make your home a more joyful, organized, and connected space."
      />
      <div className="mb-12">
        <img 
          src="https://picsum.photos/seed/family-hero/1200/400" 
          alt="A happy family laughing together while playing a board game at their dining table." 
          className="rounded-xl shadow-lg w-full h-auto object-cover"
        />
      </div>
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto space-y-12">
        {/* Home Organization Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🏠 Taming the Chaos: Home Organization</h2>
          <div className="space-y-2">
            <FAQItem question="The '10-Minute Tidy' Rule" startOpen>
              <p>Don't wait for the mess to become a monster. Every evening, set a timer for 10 minutes and have the whole family pitch in to put things back where they belong. It's a small habit that prevents weekend-long cleaning marathons and teaches kids responsibility.</p>
            </FAQItem>
            <FAQItem question="The Family 'Command Center'">
              <p>Designate one spot (a whiteboard or corkboard in the kitchen) for all family logistics. This includes the weekly schedule, important papers, and meal plan. It drastically improves <span className="font-semibold">communication in families</span> by making sure everyone is on the same page.</p>
            </FAQItem>
            <FAQItem question="The Toy Rotation System">
              <p>Kids play with about 20% of their toys 80% of the time. Box up half of their toys and store them away. Every month, swap them out. It reduces daily clutter, and the "old" toys will feel brand new, sparking fresh creativity.</p>
            </FAQItem>
          </div>
        </section>

        {/* Relationship Growth Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">💞 Beyond Parenting: Nurturing Your Partnership</h2>
          <div className="space-y-2">
              <FAQItem question="The 'Weekly Check-in'">
                  <p>Schedule a 15-minute, non-negotiable check-in with your partner each week. Don't talk about kids or chores. Ask three questions: 1. What felt good this week? 2. What was challenging? 3. How can I support you next week? This is the most powerful piece of <span className="font-semibold">family relationship advice</span> you can implement.</p>
              </FAQItem>
              <FAQItem question="How to Argue Better">
                  <p>Conflict is normal; unhealthy fighting is not. The #1 rule: attack the problem, not the person. Use "I feel..." statements instead of "You always...". If things get heated, it's okay to say, "I need a 20-minute break before we continue this."</p>
              </FAQItem>
          </div>
        </section>
        
        {/* Family Traditions Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🎉 The Magic of Rituals: Creating Family Traditions</h2>
          <div className="space-y-2">
              <FAQItem question="Why Do Traditions Matter?">
                  <p>Traditions are the glue of family life. They create a sense of identity, stability, and belonging. These shared rituals are what your kids will remember and cherish for the rest of their lives, forming the core of their childhood memories.</p>
              </FAQItem>
              <FAQItem question="Simple Tradition Ideas to Start Now">
                  <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Pancake Saturdays:</strong> A simple, delicious way to kick off the weekend together.</li>
                      <li><strong>First Day of School Interview:</strong> Ask your kids the same list of questions every year and record their answers.</li>
                      <li><strong>'High/Low/Hero':</strong> At dinner, each person shares their high point of the day, their low point, and who their "hero" was (someone who helped them).</li>
                  </ul>
              </FAQItem>
          </div>
        </section>

        {/* Humor Corner Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">😂 The Lighter Side: A Dad's Humor Corner</h2>
          <div className="space-y-2">
              <FAQItem question="The Official Dad Dictionary">
                  <ul className="list-disc pl-5 space-y-2">
                      <li><strong>The Dad Sigh:</strong> A loud, theatrical exhalation upon sitting down, indicating extreme satisfaction and the end of all physical activity.</li>
                      <li><strong>Thermostat Police:</strong> The self-appointed guardian of the home's temperature, convinced that any adjustment will lead to financial ruin.</li>
                      <li><strong>"We'll see":</strong> The universal dad-code for "Probably not, but I don't want to argue about it right now."</li>
                  </ul>
              </FAQItem>
              <FAQItem question="You Might Be a Dad If...">
                  <ul className="list-disc pl-5 space-y-2">
                      <li>...you have a favorite spatula.</li>
                      <li>...you've ever said "Don't tell your mother" after giving the kids extra ice cream.</li>
                      <li>...you get unironically excited about a new lawnmower.</li>
                  </ul>
              </FAQItem>
          </div>
        </section>

        {/* CTA Section */}
        <div className="bg-brand-light/60 dark:bg-slate-800/60 p-6 rounded-lg text-center mt-12">
          <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2">You're Part of the Crew</h3>
          <p className="text-brand-secondary dark:text-slate-300 mb-4">The journey of <span className="font-semibold">modern family life</span> is better together. Have a tradition or a tip that works for your family? We'd love to hear it.</p>
          <Link to="/contact" className="font-bold text-brand-primary hover:underline">
            Join the Conversation &rarr;
          </Link>
        </div>
      </div>
    </>
  );
};

export default FamilyLife;
