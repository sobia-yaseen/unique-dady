import React, { useState, useEffect, ReactNode } from 'react';
import { ChevronDownIcon } from '../components/Icon';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';
import { Link } from 'react-router-dom';

interface FAQItemProps {
  question: string;
  children: ReactNode;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, children }) => {
  const [isOpen, setIsOpen] = useState(false);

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

const Parenting: React.FC = () => {
  useEffect(() => {
    document.title = 'Expert Parenting for Dads | Unique Dady | Get Dad Parenting Advice';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Become a more confident father with our expert dad parenting advice. Covers first-time dad tips, newborn care, co-parenting communication, and daily parenting hacks.');
  }, []);

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How can I support my partner (and not mess things up)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your #1 job is to be a teammate. Take initiative—don't wait to be asked. Change diapers, do the laundry, handle a feeding, and tell your partner to go take a nap or a long shower. Her recovery is as important as the baby's needs. Also, listen. Be her emotional support. Preparing for fatherhood means preparing to be a rock-solid partner."
        }
      },
      {
        "@type": "Question",
        "name": "What's the secret to handling baby sleep (or lack thereof)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "There's no secret, just strategy. Work in shifts. One of you is \"on duty\" for 4-5 hours while the other gets uninterrupted sleep with earplugs. It's a game-changer. Learn the art of the swaddle—it's like a baby straightjacket of comfort. This piece of newborn care for dads isn't about getting 8 hours; it's about surviving and staying sane."
        }
      },
      {
        "@type": "Question",
        "name": "How do I manage my own stress and not lose my mind?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can't pour from an empty cup. Take 15 minutes for yourself every day. A walk, music, a podcast—anything that's not baby-related. Talk to other dads; you are not alone in feeling overwhelmed. And remember, you don't have to be perfect. You just have to be present. It's okay to feel stressed; it's not okay to ignore it."
        }
      }
    ]
  };

  return (
    <>
      <StructuredData data={faqData} />
      <Banner 
        title="The Command Center for Modern Fatherhood"
        subtitle="Here, you'll find actionable dad parenting advice to navigate every stage of raising kids, from sleepless nights to surly teens. This is your roadmap for intentional, effective fatherhood."
      />
      <div className="mb-12">
        <img 
          src="https://picsum.photos/seed/parenting-hero/1200/400" 
          alt="Dad reading a book to his child in a cozy, well-lit room" 
          className="rounded-xl shadow-lg w-full h-auto object-cover"
        />
      </div>
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto space-y-12">
        {/* New Dads Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">Your New Dad Survival Kit</h2>
          <p className="text-brand-secondary dark:text-slate-300 mb-6">Welcome to the wild, wonderful world of fatherhood. It's the toughest job you'll ever love. Here are some essential <span className="font-semibold">first-time dad tips</span> for your journey.</p>
          <div className="space-y-2">
            <FAQItem question="How can I support my partner (and not mess things up)?">
              <p>Your #1 job is to be a teammate. Take initiative—don't wait to be asked. Change diapers, do the laundry, handle a feeding, and tell your partner to go take a nap or a long shower. Her recovery is as important as the baby's needs. Also, listen. Be her emotional support. <span className="font-semibold">Preparing for fatherhood</span> means preparing to be a rock-solid partner.</p>
            </FAQItem>
            <FAQItem question="What's the secret to handling baby sleep (or lack thereof)?">
              <p>There's no secret, just strategy. Work in shifts. One of you is "on duty" for 4-5 hours while the other gets uninterrupted sleep with earplugs. It's a game-changer. Learn the art of the swaddle—it's like a baby straightjacket of comfort. This piece of <span className="font-semibold">newborn care for dads</span> isn't about getting 8 hours; it's about surviving and staying sane. For more, read our <Link to="/article/surviving-sleep-deprivation" className="text-brand-primary font-semibold hover:underline">guide to surviving sleep deprivation</Link>.</p>
            </FAQItem>
            <FAQItem question="How do I manage my own stress and not lose my mind?">
              <p>You can't pour from an empty cup. Take 15 minutes for yourself every day. A walk, music, a podcast—anything that's not baby-related. Talk to other dads; you are not alone in feeling overwhelmed. And remember, you don't have to be perfect. You just have to be present. It's okay to feel stressed; it's not okay to ignore it.</p>
            </FAQItem>
          </div>
        </section>

        {/* General Parenting Tips Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">Top 10 Parenting Tips Every Dad Should Know</h2>
          <p className="text-brand-secondary dark:text-slate-300 mb-6">These are the core <span className="font-semibold">fatherhood tips for 2025</span>. Master these actionable <span className="font-semibold">dad parenting hacks</span> for a smoother journey.</p>
          <div className="space-y-2">
            <FAQItem question="1. Connect Before You Correct">
              <p>Before addressing misbehavior, connect with the feeling. "I see you're angry we have to leave the park." Acknowledging their emotion makes them more receptive to your direction.</p>
            </FAQItem>
            <FAQItem question="2. Master the 'Dad Timeout'">
              <p>When you feel your anger rising, call a timeout for yourself. Say, "Dad needs a minute to cool down." It models healthy emotional regulation and prevents you from saying something you'll regret.</p>
            </FAQItem>
            <FAQItem question="3. Be a Thermostat, Not a Thermometer">
              <p>A thermometer reflects the temperature of a room; a thermostat sets it. In a chaotic situation, your calm presence can lower the emotional temperature for everyone.</p>
            </FAQItem>
            <FAQItem question="4. Schedule Regular 1-on-1 'Dad Dates'">
              <p>Even 20 minutes of focused, phone-free time with each child can fill their emotional cup for days. Let them choose the activity. This is powerful <span className="font-semibold">daily parenting advice</span>.</p>
            </FAQItem>
            <FAQItem question="5. Apologize When You're Wrong">
              <p>Saying "I'm sorry, I was wrong" teaches your kids humility, accountability, and that it's okay to make mistakes.</p>
            </FAQItem>
            <FAQItem question="6. Create and Defend Family Traditions">
              <p>Taco Tuesdays, Friday movie nights, silly bedtime handshakes. These rituals become the bedrock of their childhood memories and strengthen <span className="font-semibold">family bonding</span>.</p>
            </FAQItem>
            <FAQItem question="7. Let Them Fail (Safely)">
              <p>It's hard to watch them struggle, but letting them forget their homework or build a wobbly tower teaches resilience and problem-solving far better than you swooping in to save them.</p>
            </FAQItem>
            <FAQItem question="8. Praise the Effort, Not Just the Result">
              <p>Instead of "You're so smart," try "You worked so hard on that problem." This builds a growth mindset and teaches them to value persistence over innate talent.</p>
            </FAQItem>
            <FAQItem question="9. Say 'Yes' More Often">
              <p>Actively look for opportunities to say yes. "Can we build a fort?" "Can we have breakfast for dinner?" It injects fun and connection into your day and makes the necessary "no's" easier to swallow.</p>
            </FAQItem>
            <FAQItem question="10. Your Actions Are Their Blueprint">
              <p>They are always watching. How you treat your partner, talk to strangers, and handle frustration is the most powerful parenting tool you have. Be the person you want them to become.</p>
            </FAQItem>
          </div>
        </section>

        {/* Co-parenting Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">Mastering Co-Parenting: Your Team-First Playbook</h2>
          <p className="text-brand-secondary dark:text-slate-300 mb-6">Whether you're together or separated, effective co-parenting is crucial. This is your guide to healthy teamwork and communication.</p>
          <div className="space-y-2">
            <FAQItem question="What are the essential Do's and Don'ts of co-parenting?">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>DO:</strong> Communicate directly and respectfully. Keep conversations focused on the kids.</li>
                <li><strong>DO:</strong> Present a united front. Back each other up on rules, even if you discuss it privately later.</li>
                <li><strong>DON'T:</strong> Use your child as a messenger or therapist. Keep adult issues between the adults.</li>
                <li><strong>DON'T:</strong> Compete for your child's affection. This is one of the most important pieces of <span className="font-semibold">co-parenting advice</span>.</li>
              </ul>
            </FAQItem>
            <FAQItem question="How can we create a fair and consistent schedule?">
              <p>Use a shared digital calendar (like Google Calendar) to track everything. Consistency is king for kids, so try to stick to routines. Plan holidays and vacations well in advance to avoid conflict. Be flexible when possible—a little grace goes a long way. This is especially key for <span className="font-semibold">divorced dads tips</span> on logistics.</p>
            </FAQItem>
            <FAQItem question="How do we maintain a positive relationship for the kids' sake?">
              <p>Reframe your relationship: you are now business partners in the most important venture of your lives—raising a happy, healthy child. Focus on that shared goal. Speak positively (or at least neutrally) about your co-parent in front of your kids. Effective <span className="font-semibold">co-parenting communication</span> isn't about being best friends; it's about being a functional, respectful team. Your kids' emotional well-being depends on it.</p>
            </FAQItem>
          </div>
        </section>
        
        {/* Teen Parenting Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">Parenting Teenagers</h2>
          <p className="text-brand-secondary dark:text-slate-300 mb-6">They're independent one minute and need your help the next. Parenting a teen is about being a coach, not a commander.</p>
          <div className="space-y-2">
            <FAQItem question="How do I talk to my teenager about difficult topics?">
              <p>Find casual moments, like in the car or while doing chores, as direct eye contact can feel confrontational. Start by asking open-ended questions about their friends or things they've seen online. Listen more than you talk. Your goal is to be a safe person they can come to, not just a lecturer.</p>
            </FAQItem>
            <FAQItem question="How can I stay connected with my teen when they're pushing away?">
              <p>This is a normal part of their development. Don't take it personally. Shift your focus from quantity of time to quality. Find one small point of connection each day—a meme they show you, a 5-minute chat about their favorite game. Show genuine interest in *their* world, even if you don't understand it. This continues the crucial work of <span className="font-semibold">family bonding</span> through a challenging phase.</p>
            </FAQItem>
          </div>
        </section>
      </div>
    </>
  );
};

export default Parenting;
