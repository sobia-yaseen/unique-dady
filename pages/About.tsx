import React, { useEffect } from 'react';
import Card from '../components/Card';
import { QuoteIcon } from '../components/Icon';
import Banner from '../components/Banner';

const testimonials = [
  {
    text: "This site is my go-to for a quick laugh and some genuinely useful advice. It's like having a seasoned dad friend in my pocket.",
    name: "Mark T.",
    location: "Austin, TX",
  },
  {
    text: "The AI tips are surprisingly on point! I asked for a way to handle a picky eater, and the suggestion actually worked. Mind blown.",
    name: "David L.",
    location: "Chicago, IL",
  },
  {
    text: "Finally, a dad resource that doesn't feel like it's from the 1950s. It’s modern, funny, and supportive. Highly recommend.",
    name: "Kevin S.",
    location: "San Francisco, CA",
  },
];

const About: React.FC = () => {
  useEffect(() => {
    document.title = 'About Unique Dady | Our Mission for Modern Fatherhood';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Discover the mission behind Unique Dady. We're empowering modern fathers with AI-powered tools, expert knowledge, and a supportive community to navigate the adventure of parenthood.");
  }, []);

  return (
    <>
      <Banner 
        title="Our Mission"
        subtitle="To empower modern fathers with the tools, knowledge, and community they need to thrive. We believe that great dads create great futures."
      />
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-brand-primary">Who We Are</h2>
              <p className="text-brand-secondary dark:text-slate-300 leading-relaxed">
                Unique Dady was born from a simple idea: fatherhood is an epic adventure, but every adventurer needs a guide. We're not about outdated stereotypes or one-size-fits-all advice. We're about embracing the unique challenges and incredible rewards of being a dad in today's world.
              </p>
              <p className="text-brand-secondary dark:text-slate-300 leading-relaxed">
                Using cutting-edge AI like Google's Gemini, we provide fresh perspectives and creative solutions to everyday parenting problems. We're a blend of technology and heart, dedicated to making your fatherhood experience richer, more connected, and a lot more fun.
              </p>
            </div>
            <div>
              <img 
                src="https://picsum.photos/600/600?random=2" 
                alt="Portrait of Unique Dady's founder, a confident and friendly-looking father." 
                className="rounded-xl shadow-md w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-10">What Other Dads Are Saying</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="flex flex-col justify-between bg-brand-light/50 dark:bg-slate-800/50">
                  <div>
                    <QuoteIcon className="w-8 h-8 text-brand-primary/50 mb-4" />
                    <p className="text-brand-secondary dark:text-slate-300 italic mb-6">"{testimonial.text}"</p>
                  </div>
                  <footer className="text-right">
                    <p className="font-bold text-brand-dark dark:text-brand-light">{testimonial.name}</p>
                    {testimonial.location && (
                      <p className="text-sm text-brand-secondary/80 dark:text-slate-400">{testimonial.location}</p>
                    )}
                  </footer>
                </Card>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default About;