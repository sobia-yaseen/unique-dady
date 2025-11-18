import React from 'react';
import { TwitterIcon, FacebookIcon, EmailIcon, ShareIcon } from './Icon';

interface ShareButtonsProps {
  title: string;
  url: string;
  text?: string;
}

const ShareButtons: React.FC<ShareButtonsProps> = ({ title, url, text }) => {
  // The Web Share API can be sensitive to URL formats.
  // To prevent errors like "Invalid URL", we create a canonical URL,
  // primarily by ensuring 'index.html' is not part of the path,
  // which can sometimes cause issues with hash-based routing.
  const getCanonicalUrl = (inputUrl: string): string => {
    try {
      const urlObject = new URL(inputUrl);
      if (urlObject.pathname.endsWith('/index.html')) {
        urlObject.pathname = urlObject.pathname.substring(0, urlObject.pathname.length - 'index.html'.length);
      }
      return urlObject.href;
    } catch (e) {
      // Fallback to the original URL if parsing fails
      return inputUrl;
    }
  };

  const canonicalUrl = getCanonicalUrl(url);
  const shareText = text || "Check this out:";

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: shareText,
          url: canonicalUrl,
        });
      } catch (error) {
        // Log the error but don't crash. Fallback buttons are still visible.
        console.error('Error sharing content:', error);
      }
    }
  };

  const isWebShareSupported = typeof navigator !== 'undefined' && !!navigator.share;

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(title);
  
  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const emailUrl = `mailto:?subject=${encodedTitle}&body=${encodeURIComponent(shareText + ' ' + canonicalUrl)}`;

  return (
    <div className="flex flex-col items-center gap-4 my-8 p-6 bg-brand-light/60 dark:bg-slate-800/60 rounded-lg border-t border-b dark:border-slate-700">
      <h3 className="text-xl font-bold text-brand-dark dark:text-brand-light">Share this content</h3>
      <div className="flex items-center gap-4">
        {isWebShareSupported ? (
          <button
            onClick={handleNativeShare}
            className="flex items-center gap-2 bg-brand-primary text-white font-bold py-2 px-6 rounded-full hover:bg-cyan-600 transition-colors"
            title="Share"
          >
            <ShareIcon className="w-5 h-5" />
            <span>Share</span>
          </button>
        ) : (
          <>
            <a
              href={twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full text-gray-500 bg-gray-200 dark:bg-slate-700 dark:text-gray-300 hover:bg-sky-100 hover:text-sky-500 dark:hover:bg-sky-900/50 transition-colors"
              aria-label="Share on Twitter"
              title="Share on Twitter"
            >
              <TwitterIcon className="w-6 h-6" />
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full text-gray-500 bg-gray-200 dark:bg-slate-700 dark:text-gray-300 hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-blue-900/50 transition-colors"
              aria-label="Share on Facebook"
              title="Share on Facebook"
            >
              <FacebookIcon className="w-6 h-6" />
            </a>
            <a
              href={emailUrl}
              className="p-3 rounded-full text-gray-500 bg-gray-200 dark:bg-slate-700 dark:text-gray-300 hover:bg-gray-300 hover:text-gray-800 dark:hover:bg-slate-600 transition-colors"
              aria-label="Share via Email"
              title="Share via Email"
            >
              <EmailIcon className="w-6 h-6" />
            </a>
          </>
        )}
      </div>
    </div>
  );
};

export default ShareButtons;
