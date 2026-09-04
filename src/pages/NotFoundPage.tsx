import React from 'react';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center px-4">
      <SEOHead
        title="Page Not Found | TechSpaceNG"
        description="The page you requested could not be found on TechSpaceNG."
        canonicalPath="/404"
      />

      <div className="max-w-md w-full bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700/60 shadow-lg text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
          <Search className="w-8 h-8" />
        </div>

        <div>
          <span className="text-4xl font-extrabold text-primary dark:text-accent">404</span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            Page Not Found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            The page or route you were looking for doesn't exist or has moved.
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={() => onNavigate('/')}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary dark:bg-accent text-white dark:text-darkBg font-semibold py-2.5 rounded-xl shadow text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>
          <button
            onClick={() => onNavigate('/services')}
            className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-2.5 rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-slate-600"
          >
            <span>Explore Services</span>
          </button>
          <button
            onClick={() => onNavigate('/portfolio')}
            className="w-full inline-flex items-center justify-center gap-2 text-xs text-slate-500 hover:underline"
          >
            View Portfolio & Projects
          </button>
        </div>
      </div>
    </div>
  );
};
