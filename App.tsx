import React, { useState, useEffect } from 'react';
import { View } from './types';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  // Simple hash-based routing handling
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      switch (hash) {
        case 'privacy':
          setCurrentView(View.PRIVACY);
          break;
        case 'terms':
          setCurrentView(View.TERMS);
          break;
        case 'contact':
          setCurrentView(View.CONTACT);
          break;
        default:
          setCurrentView(View.HOME);
      }
    };

    // Set initial view based on hash
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view: View) => {
    let hash = '';
    switch (view) {
      case View.PRIVACY:
        hash = 'privacy';
        break;
      case View.TERMS:
        hash = 'terms';
        break;
      case View.CONTACT:
        hash = 'contact';
        break;
      default:
        hash = '';
    }
    window.location.hash = hash;
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentView) {
      case View.HOME:
        return <Home onNavigate={navigate} />;
      case View.PRIVACY:
        return <PrivacyPolicy />;
      case View.TERMS:
        return <TermsOfService />;
      case View.CONTACT:
        return <Contact />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navigation currentView={currentView} onNavigate={navigate} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;