import React, { useEffect } from 'react';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    document.title = 'Privacy Policy | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Our comprehensive Privacy Policy explains what personal data Unique Dady collects, how we use it to power our AI features and personalize your experience, and your rights concerning your information. Learn about our use of cookies, local storage, and third-party services like Google Gemini.");
  }, []);
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy",
    "url": "https://uniquedady.com/#/privacy-policy",
    "description": "Our comprehensive Privacy Policy explains what personal data Unique Dady collects, how we use it to power our AI features and personalize your experience, and your rights concerning your information.",
    "mainEntity": {
      "@type": "CreativeWork",
      "name": "Privacy Policy for Unique Dady",
      "author": {
        "@type": "Organization",
        "name": "Unique Dady"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Unique Dady",
        "logo": {
          "@type": "ImageObject",
          "url": "https://uniquedady.com/logo.png"
        }
      },
      "datePublished": "2025-10-26",
      "dateModified": "2025-10-26"
    }
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <Banner 
        title="Privacy Policy"
        subtitle="Your privacy is important to us. This policy explains what information we collect and how we use it to provide you with the best possible experience."
      />
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto">
        <div className="prose dark:prose-invert lg:prose-xl max-w-none text-brand-secondary dark:text-slate-300 leading-relaxed">
          <p><em>Last Updated: October 26, 2025</em></p>
          
          <h2>1. Introduction</h2>
          <p>Welcome to Unique Dady ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.</p>

          <h2>2. Information We Collect</h2>
          <p>We collect information that you voluntarily provide to us and information that is automatically collected when you use our services.</p>
          
          <h3>2.1. Information You Provide to Us</h3>
          <ul>
            <li><strong>Contact Information:</strong> We collect your name and email address when you subscribe to our newsletter or use our contact form to get in touch with us.</li>
            <li><strong>User-Generated Content:</strong> We may collect personal information you submit to us when you share a story or provide other content.</li>
          </ul>

          <h3>2.2. Information We Collect Automatically</h3>
          <ul>
            <li><strong>Log and Usage Data:</strong> Our servers automatically collect standard log data when you access the Site, such as your IP address, browser type, operating system, access times, and the pages you have viewed.</li>
            <li><strong>Cookies and Local Storage:</strong> We use local storage to enhance your experience. Local storage allows us to save your preferences directly in your browser. We use it for:
              <ul>
                <li><strong>Theme Preference:</strong> To remember your choice between light and dark mode on your next visit.</li>
                <li><strong>Saved Items:</strong> To keep track of the articles and stories you save to your Reading List.</li>
                <li><strong>Cookie Consent:</strong> To remember your cookie consent preferences so we don't have to ask you every time.</li>
              </ul>
            </li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect for various business purposes, including to:</p>
          <ul>
            <li>Operate and maintain our website.</li>
            <li>Improve, personalize, and expand our services.</li>
            <li>Send you newsletters and other updates if you have subscribed.</li>
            <li>Respond to your comments, questions, and requests.</li>
            <li>Analyze usage and trends to improve our website and user experience.</li>
            <li>Protect our website from fraud and ensure security.</li>
          </ul>

          <h2>4. Sharing Your Information</h2>
          <p>We do not sell, rent, or trade your personal information with any third parties for their marketing purposes. We may share information with third-party vendors and service providers who perform services for us, such as Google for the Gemini API functionality. These third parties are obligated to protect your data and are not permitted to use it for their own purposes.</p>

          <h2>5. Third-Party Services: Google Gemini API</h2>
          <p>Our interactive features, such as the Dad Tips and Dad Jokes generators, are powered by the Google Gemini API. When you interact with these features, the prompts you provide are sent to Google to generate a response. We do not send any personal identifying information with these requests. We encourage you to review <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a> to understand how they handle data.</p>
          
          <h2>6. Cookies and Your Choices</h2>
          <p>We use cookies and similar tracking technologies to analyze traffic and to personalize your experience. Upon your first visit, you are presented with a cookie consent banner where you can accept or decline the use of non-essential cookies. Essential functionality, such as remembering your theme or saved items via local storage, does not rely on tracking cookies and is necessary for the site to work as intended.</p>

          <h2>7. Data Retention</h2>
          <p>We will only keep your personal information for as long as it is necessary for the purposes set out in this privacy policy, unless a longer retention period is required or permitted by law (such as tax, accounting, or other legal requirements).</p>

          <h2>8. Your Data Protection Rights</h2>
          <p>Depending on your location, you may have the following rights regarding your personal information:</p>
          <ul>
            <li>The right to access – You have the right to request copies of your personal data.</li>
            <li>The right to rectification – You have the right to request that we correct any information you believe is inaccurate.</li>
            <li>The right to erasure – You have the right to request that we erase your personal data, under certain conditions.</li>
          </ul>
          <p>If you wish to exercise any of these rights, please contact us at the email address provided below.</p>
          
          <h2>9. Security of Your Information</h2>
          <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.</p>
          
          <h2>10. Policy for Children</h2>
          <p>We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us immediately.</p>
          
          <h2>11. Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time. The updated version will be indicated by a "Last Updated" date. We encourage you to review this privacy policy frequently to be informed of how we are protecting your information.</p>
          
          <h2>12. Contact Us</h2>
          <p>If you have questions or comments about this Privacy Policy, please contact us at: <a href="mailto:contact@uniquedady.com">contact@uniquedady.com</a></p>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
