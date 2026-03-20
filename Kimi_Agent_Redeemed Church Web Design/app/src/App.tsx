import { useState, useEffect } from 'react';
import { initializeStorage } from '@/lib/storage';
import { isAdminLoggedIn } from '@/lib/storage';
import type { Page } from '@/types';

// Sections
import Home from '@/sections/Home';
import Bible from '@/sections/Bible';
import OpenHeavens from '@/sections/OpenHeavens';
import SundaySchool from '@/sections/SundaySchool';
import Announcements from '@/sections/Announcements';
import General from '@/sections/General';
import Admin from '@/sections/Admin';

// Components
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Initialize storage on app load
    initializeStorage();
    setIsAdmin(isAdminLoggedIn());
  }, []);

  // Check admin status periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAdmin(isAdminLoggedIn());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'bible':
        return <Bible />;
      case 'open-heavens':
        return <OpenHeavens />;
      case 'sunday-school':
        return <SundaySchool />;
      case 'announcements':
        return <Announcements />;
      case 'general':
        return <General />;
      case 'admin':
        return <Admin onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-50">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        isAdmin={isAdmin}
      />
      <main className="min-h-screen">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
