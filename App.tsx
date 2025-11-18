import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Tips from './pages/Tips';
import Contact from './pages/Contact';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import DadJokes from './pages/DadJokes';
import Parenting from './pages/Parenting';
import Health from './pages/Health';
import Career from './pages/Career';
import Activities from './pages/Activities';
import FamilyLife from './pages/FamilyLife';
import Reviews from './pages/Reviews';
import Stories from './pages/Stories';
import StoryDetail from './pages/StoryDetail';
import Podcast from './pages/Podcast';
import Breadcrumb from './components/Breadcrumb';
import Quizzes from './pages/Quizzes';
import QuizDetail from './pages/QuizDetail';
import Saved from './pages/Saved';
import { ThemeProvider } from './contexts/ThemeContext';
import { SavedItemsProvider } from './contexts/SavedItemsContext';
import ScrollToTop from './components/ScrollToTop';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import CookieConsent from './components/CookieConsent';
import Search from './pages/Search';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <SavedItemsProvider>
        <HashRouter>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen font-sans">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Breadcrumb />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/parenting" element={<Parenting />} />
                <Route path="/health" element={<Health />} />
                <Route path="/career" element={<Career />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/family-life" element={<FamilyLife />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/tips" element={<Tips />} />
                <Route path="/dad-jokes" element={<DadJokes />} />
                <Route path="/quizzes" element={<Quizzes />} />
                <Route path="/quiz/:quizSlug" element={<QuizDetail />} />
                <Route path="/stories" element={<Stories />} />
                <Route path="/story/:storySlug" element={<StoryDetail />} />
                <Route path="/podcast" element={<Podcast />} />
                <Route path="/articles" element={<Articles />} />
                <Route path="/articles/:categorySlug" element={<Articles />} />
                <Route path="/article/:articleSlug" element={<ArticleDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/saved" element={<Saved />} />
                <Route path="/search" element={<Search />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              </Routes>
            </main>
            <Footer />
            <CookieConsent />
          </div>
        </HashRouter>
      </SavedItemsProvider>
    </ThemeProvider>
  );
};

export default App;