import React from 'react';
import {
  BookOpen,
  FileText,
  ExternalLink,
  ArrowRight,
  BookmarkCheck,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_RESOURCES } from '../data/companyData';

interface ResourcesPageProps {
  onNavigate: (path: string) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate }) => {
  const researchItems = COMPANY_RESOURCES.filter(
    (r) => r.type === 'Research Publication' || r.type === 'Research in Progress'
  );
  const technicalGuides = COMPANY_RESOURCES.filter((r) => r.type === 'Technical Guide');

  const resourcesSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Research & Technical Resources | TechSpaceNG',
    url: 'https://techspacen.com.ng/resources',
    description: 'Technical research publications in computational algorithm efficiency, industrial IoT predictive maintenance, and IT best practice guides by TechSpaceNG.',
  };

  return (
    <div className="pt-24 pb-20 bg-white dark:bg-[#050507] min-h-screen">
      <SEOHead
        title="Research & Technical Resources | TechSpaceNG"
        description="Technical research publications in computational algorithm efficiency, industrial IoT predictive maintenance, and IT best practice guides by TechSpaceNG."
        canonicalPath="/resources"
        schema={resourcesSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Resources', path: '/resources' }]} onNavigate={onNavigate} />

        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
            Knowledge & Publications
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em] leading-tight">
            Research & Resources
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
            Discover peer-reviewed computational research, active machine learning investigations, and practical IT infrastructure guides from TechSpaceNG.
          </p>
        </div>

        {/* Section 1: Preserved Research Publications */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] text-neutral-900 dark:text-white flex items-center justify-center border border-neutral-200/60 dark:border-neutral-800/70">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white tracking-tight">
                Academic & Computational Research
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-normal">
                Peer-reviewed research and applied machine learning initiatives.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {researchItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl p-8 border border-neutral-200/60 dark:border-neutral-800/70"
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`text-[11px] font-medium px-3 py-1 rounded-full ${
                      item.type === 'Research Publication'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {item.type}
                  </span>
                  {item.publishedDate && (
                    <span className="text-xs text-neutral-400">• {item.publishedDate}</span>
                  )}
                  {item.authors && (
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      • Lead Author: <strong className="font-medium text-neutral-800 dark:text-neutral-200">{item.authors}</strong>
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-2 leading-snug tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/70">
                  <div className="flex flex-wrap gap-1.5">
                    {item.topics.map((t, idx) => (
                      <span
                        key={idx}
                        className="bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs px-2.5 py-0.5 rounded-full font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-950 font-medium text-xs px-4 py-1.5 rounded-full transition-all shadow-none"
                    >
                      <span>Read on ResearchGate</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Technical Guides & Best Practice Articles */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] text-neutral-900 dark:text-white flex items-center justify-center border border-neutral-200/60 dark:border-neutral-800/70">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white tracking-tight">
                Technical Guides & Architecture Insights
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-normal">
                Practical guides to help organizations make smart technology decisions.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {technicalGuides.map((guide) => (
              <div
                key={guide.id}
                className="bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl p-7 border border-neutral-200/60 dark:border-neutral-800/70 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                    <span className="font-medium text-neutral-900 dark:text-white">
                      {guide.publishedDate}
                    </span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-950 dark:text-white mb-2 tracking-tight">
                    {guide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 font-normal">
                    {guide.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200/60 dark:border-neutral-800/70 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {guide.topics.map((t, idx) => (
                      <span
                        key={idx}
                        className="bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-[11px] px-2 py-0.5 rounded-full font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => onNavigate('/contact')}
                    className="text-neutral-950 dark:text-white font-medium text-xs hover:opacity-75 flex items-center gap-1 shrink-0 transition-opacity"
                  >
                    <span>Discuss Implementation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation Callout */}
        <div className="bg-neutral-950 text-white rounded-3xl p-8 sm:p-12 text-center border border-white/[0.08]">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-2 tracking-tight">
            Interested in Research Collaboration or Technical Consulting?
          </h2>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto mb-6 font-normal">
            We partner with higher institutions, research laboratories, and enterprise R&D groups on applied machine learning and algorithmic optimization.
          </p>
          <button
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 bg-white text-neutral-950 hover:bg-neutral-100 font-medium px-7 py-2.5 rounded-full text-xs transition-all shadow-none"
          >
            <span>Reach Out to Our Researchers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
