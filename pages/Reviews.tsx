import React, { useEffect } from 'react';
import { REVIEWS } from '../data/reviews';
import { StarIcon } from '../components/Icon';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const totalStars = 5;
  const filledStars = Math.round(rating * 2) / 2; // Round to nearest 0.5
  return (
    <div className="flex items-center">
      {[...Array(totalStars)].map((_, index) => (
        <StarIcon 
          key={index} 
          className="w-5 h-5 text-amber-400" 
          filled={index < filledStars} 
        />
      ))}
      <span className="ml-2 text-sm font-medium text-gray-500 dark:text-slate-400">{rating.toFixed(1)}</span>
    </div>
  );
};

const Reviews: React.FC = () => {
  useEffect(() => {
    document.title = 'Dad-Approved Gear Reviews | Best Baby Products 2025 | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Honest reviews of the best baby products, tech gadgets for dads, and parenting tools for 2025. We test the gear so you can spend more time being a great dad.');
  }, []);

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Gear': return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300';
      case 'Tech': return 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200';
      case 'Lifestyle': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-12">
      <Banner 
        title="Reviews & Recommendations"
        subtitle="We cut through the noise with honest parenting tools reviews, our picks for the best baby products of 2025, and the tech gadgets for dads that are actually worth it."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {REVIEWS.map((review) => {
          const structuredData = {
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": review.name,
            "image": review.image,
            "description": review.summary,
            "review": {
              "@type": "Review",
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": review.rating,
                "bestRating": "5"
              },
              "author": {
                "@type": "Organization",
                "name": "Unique Dady"
              }
            }
          };

          return (
            <div key={review.name} className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 rounded-xl shadow-lg overflow-hidden flex flex-col">
              <StructuredData data={structuredData} />
              <img src={review.image} alt={`Product image of ${review.name}`} className="w-full h-48 object-cover"/>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getCategoryColor(review.category)}`}>
                    {review.category}
                  </span>
                  <StarRating rating={review.rating} />
                </div>
                <h2 className="text-xl font-bold text-brand-dark dark:text-brand-light mb-2">{review.name}</h2>
                <p className="text-brand-secondary dark:text-slate-300 text-sm leading-relaxed flex-grow mb-4">{review.summary}</p>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <h3 className="font-semibold text-green-600 dark:text-green-400">Pros</h3>
                    <ul className="list-disc pl-5 text-green-700 dark:text-green-300">
                      {review.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-red-600 dark:text-red-400">Cons</h3>
                    <ul className="list-disc pl-5 text-red-700 dark:text-red-300">
                      {review.cons.map((con, i) => <li key={i}>{con}</li>)}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-6">
                  <a 
                    href={review.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-600 transition-colors duration-300"
                  >
                    Check Price
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="text-center text-xs text-gray-500 dark:text-slate-500 bg-gray-100 dark:bg-slate-800 p-4 rounded-lg">
        <h3 className="font-bold mb-1 dark:text-slate-400">Affiliate Disclosure</h3>
        <p>
          Unique Dady is a reader-supported publication. When you buy through links on our site, we may earn an affiliate commission. 
          This helps us continue to find and test the best products for dads everywhere. We only recommend products we truly believe in. Thank you for your support!
        </p>
      </div>

    </div>
  );
};

export default Reviews;
