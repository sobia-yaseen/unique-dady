import React, { useState, useEffect } from 'react';
import Banner from '../components/Banner';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us & Share Your Story | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Get in touch with the Unique Dady team. Share your story, ask a question, or explore collaboration ideas. We'd love to hear from the community.");
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form submission here.
    // For this example, we'll just show a success message.
    setSubmitted(true);
  };

  return (
    <>
      <Banner 
        title="Get In Touch"
        subtitle="Have a story to share, a question, or a collaboration idea? We'd love to hear from you. Drop us a line, and we'll get back to you as soon as we can wrangle the kids."
      />
      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-brand-dark dark:text-brand-light">Contact Info</h2>
          <div className="space-y-2 pt-4">
            <p className="text-brand-secondary dark:text-slate-300"><strong>Email:</strong> contact@uniquedady.com</p>
            <p className="text-brand-secondary dark:text-slate-300"><strong>Socials:</strong> @UniqueDady</p>
          </div>
        </div>
        <div>
          {submitted ? (
            <div className="flex items-center justify-center h-full bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 p-8 rounded-lg text-center">
              <p className="text-xl font-semibold">Thanks for reaching out! We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-brand-secondary dark:text-slate-300">Name</label>
                <input type="text" id="name" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm dark:text-white"/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brand-secondary dark:text-slate-300">Email</label>
                <input type="email" id="email" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm dark:text-white"/>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-secondary dark:text-slate-300">Message</label>
                <textarea id="message" rows={5} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm dark:text-white"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-md hover:bg-cyan-600 transition-colors duration-300">
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default Contact;