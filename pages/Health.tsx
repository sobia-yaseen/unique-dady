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

const Health: React.FC = () => {
  useEffect(() => {
    document.title = 'Health & Wellness for Dads | Fitness, Mental Health & Nutrition | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Your guide to a healthy dad lifestyle. Get home fitness plans, stress management tips for fathers, nutrition hacks, and sleep advice to stay strong and present for your family.');
  }, []);

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is a good home fitness plan for a busy dad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A great plan requires zero equipment and can be done in 20-30 minutes, 3-4 times a week. Focus on consistency. Start with bodyweight exercises like squats, push-ups, and planks. Gradually add intensity with lunges and high knees. The goal is to make it a sustainable habit."
        }
      },
      {
        "@type": "Question",
        "name": "How can dads manage stress?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Practice micro-mindfulness with 60-second breathing exercises. Defend your hobbies by scheduling at least 30 minutes a week for something you enjoy. Talk to your partner or other dads about your feelings. Prioritize rest, which can be quiet activities that recharge you, not just sleep."
        }
      },
      {
        "@type": "Question",
        "name": "What are some simple nutrition hacks for dads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Focus on a 3-ingredient breakfast with protein, healthy fat, and fiber (e.g., Greek yogurt with nuts and berries). Keep high-protein snacks like almonds or jerky on hand to avoid energy crashes. Stay hydrated by drinking from a large reusable water bottle throughout the day."
        }
      }
    ]
  };

  return (
    <>
      <StructuredData data={faqData} />
      <Banner 
        title="The Dad's Health & Wellness Hub"
        subtitle="You can't pour from an empty cup. This is your command center for building a healthy dad lifestyle, packed with actionable advice on dad fitness, mental health, and more—no gym membership required."
      />
       <div className="mb-12">
        <img 
          src="https://picsum.photos/seed/health-hero/1200/400" 
          alt="Fit dad jogging outdoors while pushing a stroller on a sunny day." 
          className="rounded-xl shadow-lg w-full h-auto object-cover"
        />
      </div>
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto space-y-12">
        {/* Fitness Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🏋️ Dad Fitness</h2>
          <div className="space-y-2">
            <FAQItem question="The 4-Week Busy Dad Home Fitness Plan" startOpen>
              <p className="mb-4">This <span className="font-semibold">dad exercise routine</span> requires zero equipment and can be done in 20-30 minutes. The goal is consistency, not intensity. Remember, something is always better than nothing.</p>
              <h3 className="font-bold text-brand-dark dark:text-brand-light">Week 1: Build the Foundation (3 days this week)</h3>
              <ul className="list-disc pl-5 mb-4">
                <li>Bodyweight Squats: 3 sets of 10-12 reps</li>
                <li>Push-ups (on knees if needed): 3 sets to failure</li>
                <li>Plank: 3 sets, hold for 30 seconds</li>
                <li>Jumping Jacks: 60 seconds</li>
              </ul>
              <h3 className="font-bold text-brand-dark dark:text-brand-light">Week 2: Add Intensity (3 days this week)</h3>
              <ul className="list-disc pl-5 mb-4">
                <li>Walking Lunges: 3 sets of 10 reps per leg</li>
                <li>Push-ups: 3 sets to failure</li>
                <li>Glute Bridges: 3 sets of 15 reps</li>
                <li>High Knees: 60 seconds</li>
              </ul>
              <h3 className="font-bold text-brand-dark dark:text-brand-light">Week 3: Boost Endurance (4 days this week)</h3>
              <ul className="list-disc pl-5 mb-4">
                <li>Combine Week 1 & 2 exercises into a circuit.</li>
                <li>Perform each exercise for 45 seconds with 15 seconds rest.</li>
                <li>Complete the full circuit 3 times.</li>
              </ul>
              <h3 className="font-bold text-brand-dark dark:text-brand-light">Week 4: Make It a Habit (4 days this week)</h3>
              <ul className="list-disc pl-5">
                <li>Continue the circuit training from Week 3.</li>
                <li>Try to beat your previous reps or add an extra round.</li>
                <li>The goal is to make this a consistent part of your routine. These <span className="font-semibold">home workouts for dads</span> are designed for a busy life!</li>
              </ul>
            </FAQItem>
            <FAQItem question="How can I exercise *with* my kids?">
              <p>Turn it into a game. "Animal walks" (bear crawls, frog jumps), backyard obstacle courses, or spontaneous dance parties are great cardio. Use your toddler as a (very willing) weight for squats. This approach makes fitness fun, creates bonding time, and models a healthy lifestyle for them.</p>
            </FAQItem>
            <FAQItem question="What's more important: intensity or consistency?">
              <p>Consistency wins, every single time. A brisk 15-minute walk every day is far more beneficial than a heroic, hour-long workout once a month that leaves you sore and unmotivated. Build the habit first, then worry about adding intensity later.</p>
            </FAQItem>
            <FAQItem question="I know I should exercise, but how do I find the motivation?">
              <p>Motivation is fleeting; discipline is what builds habits. Start small—ridiculously small. Commit to just 5 minutes of walking. The goal isn't the workout; it's the act of starting. 'Habit-stack' by linking your workout to an existing routine, like right after you drop the kids at school. Finally, reframe it: you're not exercising to look a certain way, you're investing in the energy to be an active, playful dad for years to come.</p>
            </FAQItem>
            <FAQItem question="Is it okay to skip a workout? What about rest days?">
              <p>Absolutely. Rest is not a failure; it's a critical part of the plan. Your muscles repair and grow stronger on rest days. Listen to your body. If you're genuinely exhausted or sore, taking a day off is smarter than pushing through and risking injury. You can also try "active recovery"—a light walk or some stretching—which is often better than doing nothing at all.</p>
            </FAQItem>
            <FAQItem question="What's the simplest workout I can do with zero time?">
              <p>The '10-10-10'. Do 10 push-ups (on knees is fine), 10 bodyweight squats, and a 10-second plank. That's one round. Try to do it once in the morning and once in the evening. It takes less than 60 seconds and is surprisingly effective at building a habit and maintaining strength.</p>
            </FAQItem>
          </div>
        </section>

        {/* Mental Health Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🧘 Mental Health</h2>
          <div className="space-y-2">
              <FAQItem question="Managing Stress as a Dad: Stay Calm and Centered" startOpen>
                  <p>Your <span className="font-semibold">dad mental health</span> is just as important as your physical health. Here are strategies for <span className="font-semibold">stress relief for fathers</span> to help maintain your <span className="font-semibold">emotional wellbeing as a dad</span>.</p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li><strong>Practice Micro-Mindfulness:</strong> You don't need an hour to meditate. Find 60-second windows. While waiting for your coffee, take three deep breaths. Inhale for 4 seconds, hold for 4, exhale for 6. This simple act can reset your nervous system.</li>
                      <li><strong>Defend Your Hobbies:</strong> Remember that thing you loved doing before kids? Schedule 30-60 minutes a week for it. It's not selfish; it's essential. It reminds you that you're a whole person, not just "Dad."</li>
                      <li><strong>Talk It Out (For Real):</strong> Talk to your partner, a friend, or another dad. You're not the only one feeling overwhelmed. Saying "Today was tough" out loud can lift a huge weight. Don't bottle it up.</li>
                      <li><strong>Prioritize Rest, Not Just Sleep:</strong> Sometimes you can't get more sleep, but you can get more rest. This means activities that recharge you. It could be listening to a podcast, sitting in silence for 10 minutes, or reading a chapter of a book. Learn more in our <Link to="/article/surviving-sleep-deprivation" className="text-brand-primary font-semibold hover:underline">guide to surviving sleep deprivation</Link>.</li>
                  </ul>
              </FAQItem>
              <FAQItem question="What is a 'Digital Detox' and why should I do it?">
                  <p>A digital detox means taking a planned break from screens. Start small: implement a "no-phone-hour" after you get home from work. The constant notifications and scrolling increase background stress levels. Disconnecting, even briefly, allows your brain to relax and helps you be more present with your family.</p>
              </FAQItem>
              <FAQItem question="How can nature improve my mental health?">
                  <p>Spending just 20 minutes in a natural setting—a park, a trail, even your own backyard—can significantly lower stress hormones like cortisol. It's a scientifically-proven mood booster. For extra benefit, leave the headphones at home and focus on the sounds around you.</p>
              </FAQItem>
              <FAQItem question="How do I deal with 'dad guilt'?">
                <p>"Dad guilt"—feeling like you're not doing enough at work or at home—is very real. Acknowledge it, don't ignore it. Recognize that you can't be 100% in two places at once. Focus on being 100% present wherever you are. When you're with your kids, put the phone away and truly engage. When you're at work, focus on work. Quality of time often matters more than quantity.</p>
              </FAQItem>
              <FAQItem question="I'm not a 'feelings' guy. Is there a practical way to manage my thoughts?">
                <p>Try a 5-minute "brain dump" before you go to bed. This isn't a diary. Just take a piece of paper and write down everything that's swirling in your head: the to-do list, the worries, the random ideas. Getting it out of your head and onto paper can significantly quiet your mind and reduce mental clutter, helping you relax and sleep better.</p>
              </FAQItem>
              <FAQItem question="What's a simple mindfulness exercise I can do at my desk?">
                <p>Try the '3-3-3' rule for grounding. When you feel overwhelmed, look around and name three things you can see. Then, name three sounds you can hear. Finally, move three parts of your body—your ankle, fingers, or arm. This simple technique quickly grounds you in the present moment and pulls you out of an anxiety spiral. It's a perfect reset button during a stressful workday.</p>
              </FAQItem>
          </div>
        </section>

        {/* Nutrition Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🍎 Nutrition</h2>
          <div className="space-y-2">
              <FAQItem question="Fueling Fatherhood: Simple Nutrition Hacks" startOpen>
                  <p>You need energy to keep up. Forget complex diets. Focus on these simple rules.</p>
                   <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li><strong>The 3-Ingredient Breakfast:</strong> Your morning meal should have protein, healthy fat, and fiber. Examples: Greek yogurt with nuts and berries. Or two eggs with a slice of whole-wheat toast and avocado. It's fast and will keep you full until lunch.</li>
                      <li><strong>Master Healthy Snacking:</strong> Kid snacks are usually carb-heavy. Keep your own stash of high-protein options: beef jerky, almonds, string cheese, or a protein bar. It'll prevent energy crashes and stop you from raiding the Goldfish crackers.</li>
                      <li><strong>Hydration is Your Superpower:</strong> Dehydration can feel like exhaustion and irritability. Get a large reusable water bottle and keep it with you all day. Aim to drink two full bottles before dinner. It's the simplest energy booster there is.</li>
                  </ul>
              </FAQItem>
              <FAQItem question="What's the easiest way to start meal prepping?">
                <p>Don't try to prep seven days of unique meals at once. Start with 'component prepping.' On Sunday, just cook a big batch of a versatile protein (like grilled chicken or ground turkey) and a whole grain (like quinoa or brown rice). Store them in the fridge. This way, you can quickly assemble healthy bowls, salads, or wraps throughout the week without the pressure of having full meals planned out.</p>
              </FAQItem>
              <FAQItem question="Does eating together as a family really matter?">
                <p>Yes, immensely. Studies show that regular family meals are linked to better mental health in kids, healthier eating habits, and stronger family bonds. Aim for a few screen-free meals together each week. Connection is a key ingredient to a healthy life.</p>
              </FAQItem>
              <FAQItem question="What's the #1 thing to look for on a nutrition label?">
                <p>Focus on 'Added Sugars.' Natural sugars in fruit are fine, but added sugars are what you want to minimize, especially in foods marketed to kids like yogurt, cereal, and sauces. It's a simple check that can make a big impact on your family's health.</p>
              </FAQItem>
               <FAQItem question="What are some healthy grilling tips for dads?">
                <p>Grilling is a dad's domain, and it can be super healthy. Choose leaner cuts of meat like chicken breast or flank steak. Load up on veggie skewers—bell peppers, zucchini, onions, and cherry tomatoes are fantastic on the grill. Instead of sugary BBQ sauces, try a rub of spices like smoked paprika, garlic powder, and cumin for big flavor without the added sugar.</p>
              </FAQItem>
              <FAQItem question="How can I upgrade my go-to snacks to be healthier?">
                <p>Think "simple swaps." Instead of potato chips, grab a handful of almonds or some air-popped popcorn. Instead of a sugary soda, try sparkling water with a squeeze of lime. Instead of a candy bar for a quick energy boost, have an apple with a tablespoon of peanut butter. These small changes add up to a big difference in your energy levels.</p>
              </FAQItem>
          </div>
        </section>

        {/* Sleep Habits Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">😴 Sleep Habits</h2>
          <div className="space-y-2">
              <FAQItem question="Recharge Your Dad-Battery: Better Sleep Habits" startOpen>
                  <p>Getting 8 hours is a fantasy for many dads. The goal is to improve the quality of the sleep you *do* get.</p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>Create a 'Power-Down' Routine:</strong> For 30 minutes before bed, put all screens away. The blue light from phones and TVs wrecks your sleep quality. Read a book, listen to music, or talk with your partner instead. This tells your brain it's time to sleep.</li>
                    <li><strong>Optimize Your Sleep Environment:</strong> Make your bedroom a cave: dark, cool, and quiet. Use blackout curtains or an eye mask. Turn the thermostat down. A cool room promotes deeper sleep.</li>
                  </ul>
              </FAQItem>
              <FAQItem question="How late is too late for caffeine?">
                <p>Caffeine has a half-life of about 5-6 hours, meaning half of it is still in your system that long after you drink it. To protect your sleep quality, a good rule of thumb is to cut off all caffeine (coffee, tea, soda) by 2 PM.</p>
              </FAQItem>
              <FAQItem question="Is a consistent bedtime important for adults?">
                <p>Absolutely. Going to bed and waking up around the same time every day—even on weekends—helps regulate your body's internal clock (circadian rhythm). This leads to more restorative, higher-quality sleep, even if the quantity is sometimes less than ideal.</p>
              </FAQItem>
              <FAQItem question="What should I do if I can't fall asleep?">
                <p>Don't just lie there tossing and turning for more than 20 minutes. Get out of bed and do something quiet and relaxing in low light, like reading a boring book (no screens!). Return to bed only when you feel sleepy. This helps your brain maintain the connection that bed is for sleeping, not for worrying.</p>
              </FAQItem>
              <FAQItem question="Does a 'nightcap' (alcoholic drink) actually help with sleep?">
                <p>It's a common myth. While alcohol can make you feel drowsy and fall asleep faster, it significantly disrupts the quality of your sleep later in the night. It suppresses REM sleep, which is crucial for mental restoration. You might fall asleep quicker, but you'll wake up feeling less rested. If you're struggling with sleep, alcohol is more likely to be a cause than a solution.</p>
              </FAQItem>
              <FAQItem question="How can I create a better 'wind-down' routine?">
                <p>Create a 30-minute "buffer zone" between your busy day and sleep. This is a consistent routine that signals to your brain it's time to rest. An effective routine could be: 10 minutes of tidying the kitchen, 10 minutes of prepping for the next morning (packing lunches, laying out clothes), and 10 minutes of reading a physical book. This transitions you from "doing" mode to "resting" mode.</p>
              </FAQItem>
          </div>
        </section>
      </div>
    </>
  );
};

export default Health;