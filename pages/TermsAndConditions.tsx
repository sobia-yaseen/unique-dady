import React, { useEffect } from 'react';
import Banner from '../components/Banner';

const TermsAndConditions: React.FC = () => {
  useEffect(() => {
    document.title = 'Terms & Conditions | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Please read the Terms and Conditions for using the Unique Dady website. Your access to and use of the service is conditioned on your acceptance of these terms.");
  }, []);

  return (
    <>
      <Banner 
        title="Terms & Conditions"
        subtitle="Please read these terms carefully before using our website."
      />
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto">
        <div className="prose dark:prose-invert lg:prose-xl max-w-none text-brand-secondary dark:text-slate-300 leading-relaxed">
          <p><em>Last Updated: October 26, 2025</em></p>
          
          <h2>1. Agreement to Terms</h2>
          <p>By accessing and using this website ("Site"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this Site.</p>

          <h2>2. Intellectual Property</h2>
          <p>The Site and its original content, features, and functionality are owned by Unique Dady and are protected by international copyright, trademark, and other intellectual property or proprietary rights laws. The content provided is for your personal, non-commercial use only.</p>

          <h2>3. User Conduct</h2>
          <p>You agree not to use the Site in a way that:</p>
          <ul>
            <li>Is unlawful, threatening, abusive, or harassing.</li>
            <li>Violates any applicable local, state, national, or international law.</li>
            <li>Attempts to gain unauthorized access to our computer systems or engage in any activity that disrupts, diminishes the quality of, interferes with the performance of, or impairs the functionality of the Site.</li>
          </ul>

          <h2>4. User-Generated Content</h2>
          <p>If you submit content to us (e.g., stories, comments), you grant us a non-exclusive, royalty-free, perpetual, and worldwide license to use, reproduce, modify, and display such content in connection with the Site. You represent and warrant that you own or have the necessary rights to the content you submit.</p>

          <h2>5. Disclaimers</h2>
          <p>The content on this Site is provided for general information and entertainment purposes only. It is not intended as, and shall not be understood or construed as, professional advice. While we strive to provide accurate information, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, or completeness of any information on the Site.</p>
          
          <h2>6. Limitation of Liability</h2>
          <p>In no event shall Unique Dady, nor its directors, employees, or partners, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Site.</p>

          <h2>7. Governing Law</h2>
          <p>These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which the website is based, without regard to its conflict of law provisions.</p>
          
          <h2>8. Changes to Terms</h2>
          <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms and Conditions on this page and updating the "Last Updated" date.</p>
          
          <h2>9. Contact Us</h2>
          <p>If you have any questions about these Terms, please contact us at: contact@uniquedady.com</p>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;
