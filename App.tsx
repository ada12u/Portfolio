import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './src/components/Navbar';
import { Footer } from './src/components/Footer';
import { HomePage } from './src/pages/HomePage';
import { AboutPage } from './src/pages/AboutPage';
import { ServicesPage } from './src/pages/ServicesPage';
import { PortfolioPage } from './src/pages/PortfolioPage';
import { ResourcesPage } from './src/pages/ResourcesPage';
import { ContactPage } from './src/pages/ContactPage';
import { NotFoundPage } from './src/pages/NotFoundPage';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    // Initial path parsing with backward compatibility for hashes
    const hash = window.location.hash.toLowerCase();
    if (hash === '#projects') return '/portfolio';
    if (hash === '#about') return '/about';
    if (hash === '#services') return '/services';
    if (hash === '#skills') return '/about';
    if (hash === '#research') return '/resources';
    if (hash === '#contact') return '/contact';

    const pathname = window.location.pathname;
    return pathname || '/';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    }
    return false;
  });

  // Dark mode class sync with documentElement
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Listen to browser Back / Forward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const pathname = window.location.pathname;
      setCurrentPath(pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleNavigate = (path: string) => {
    // Clean up path
    const targetPath = path.startsWith('/') ? path : `/${path}`;

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPath(targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route Resolver
  const renderCurrentPage = () => {
    const cleanPath = currentPath.replace(/\/$/, '') || '/';
    const lowerPath = cleanPath.toLowerCase();

    if (lowerPath === '/') {
      return <HomePage onNavigate={handleNavigate} />;
    }
    if (lowerPath === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }
    if (lowerPath === '/services') {
      return <ServicesPage onNavigate={handleNavigate} />;
    }
    if (lowerPath === '/portfolio') {
      return <PortfolioPage onNavigate={handleNavigate} />;
    }
    if (lowerPath.startsWith('/portfolio/')) {
      const slug = cleanPath.replace(/^\/portfolio\//i, '');
      return <PortfolioPage onNavigate={handleNavigate} activeSlug={slug} />;
    }
    if (lowerPath === '/resources' || lowerPath === '/research') {
      return <ResourcesPage onNavigate={handleNavigate} />;
    }
    if (lowerPath === '/contact') {
      return <ContactPage onNavigate={handleNavigate} />;
    }

    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200 selection:bg-amber-400 selection:text-slate-900 w-full max-w-full overflow-x-hidden">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main className="flex-grow w-full max-w-full overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath.replace(/\/$/, '') || '/'}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="w-full max-w-full overflow-x-hidden"
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
