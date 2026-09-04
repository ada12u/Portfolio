import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ExternalLink,
  GitBranch,
  CheckCircle2,
  X,
  ArrowRight,
  Layers,
  Code2,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_PROJECTS } from '../data/companyData';
import { Project } from '../../types';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
  activeSlug?: string;
}

const CATEGORIES = [
  'All',
  'Software & Apps',
  'Web Applications',
  'Educational & Management Systems',
  'Networking & Infrastructure',
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate, activeSlug }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // If activeSlug is passed via router, open that project modal
  useEffect(() => {
    if (activeSlug) {
      const found = COMPANY_PROJECTS.find((p) => p.slug === activeSlug);
      if (found) {
        setActiveProject(found);
      }
    } else {
      setActiveProject(null);
    }
  }, [activeSlug]);

  const filteredProjects = useMemo(() => {
    return COMPANY_PROJECTS.filter((p) => {
      const matchesCategory =
        selectedCategory === 'All' || p.category === selectedCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Technology Portfolio & Case Studies | TechSpaceNG',
    url: 'https://techspacen.com.ng/portfolio',
    description: 'Explore the full portfolio of custom software, academic result verification portals, local server solutions, and web systems developed by TechSpaceNG.',
    hasPart: COMPANY_PROJECTS.map((p) => ({
      '@type': 'CreativeWork',
      name: p.title,
      description: p.description,
      image: p.imageUrl,
      url: p.liveUrl || `https://techspacen.com.ng/portfolio/${p.slug || ''}`,
      keywords: p.tags.join(', '),
    })),
  };

  const handleOpenDetail = (project: Project) => {
    setActiveProject(project);
    if (project.slug) {
      window.history.pushState({}, '', `/portfolio/${project.slug}`);
    }
  };

  const handleCloseDetail = () => {
    setActiveProject(null);
    window.history.pushState({}, '', '/portfolio');
  };

  return (
    <div className="pt-24 pb-20 bg-white dark:bg-[#050507] min-h-screen">
      <SEOHead
        title={
          activeProject
            ? `${activeProject.title} | TechSpaceNG Case Study`
            : 'Technology Portfolio & Case Studies | TechSpaceNG'
        }
        description={
          activeProject
            ? activeProject.description
            : 'Explore the full portfolio of custom software, academic result verification portals, local server solutions, and web applications developed by TechSpaceNG.'
        }
        canonicalPath={activeProject?.slug ? `/portfolio/${activeProject.slug}` : '/portfolio'}
        schema={portfolioSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={
            activeProject
              ? [
                  { label: 'Portfolio', path: '/portfolio' },
                  { label: activeProject.title },
                ]
              : [{ label: 'Portfolio', path: '/portfolio' }]
          }
          onNavigate={onNavigate}
        />

        {/* Page Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
            Work & Deployments
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em] leading-tight">
            Portfolio
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
            Real software architectures, institutional verification portals, CBT examination platforms, and on-premise infrastructure delivered for real-world impact.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-5 bg-[#f5f5f7] dark:bg-[#161617] p-3 sm:p-3.5 rounded-2xl border border-neutral-200/60 dark:border-neutral-800/70">
          {/* Categories */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    active
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                      : 'bg-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search keyword or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full text-xs text-neutral-950 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600 transition-all"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl border border-neutral-200/60 dark:border-neutral-800/70">
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
              No projects match the selected criteria.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-neutral-950 dark:text-white font-medium text-xs hover:opacity-75"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => (
              <div
                key={project.title}
                className="bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl overflow-hidden border border-neutral-200/60 dark:border-neutral-800/70 flex flex-col justify-between group transition-all"
              >
                <div>
                  <div
                    onClick={() => handleOpenDetail(project)}
                    className="relative h-56 overflow-hidden bg-neutral-200 dark:bg-neutral-900 cursor-pointer"
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {project.liveUrl && (
                      <span className="absolute top-3 right-3 bg-emerald-500 text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                        Live
                      </span>
                    )}
                    {project.category && (
                      <span className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    {project.clientType && (
                      <div className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 mb-1 uppercase tracking-wider">
                        Client: {project.clientType}
                      </div>
                    )}
                    <h3
                      onClick={() => handleOpenDetail(project)}
                      className="text-lg font-semibold text-neutral-950 dark:text-white mb-2 cursor-pointer hover:opacity-80 transition-opacity tracking-tight"
                    >
                      {project.title}
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed mb-4 line-clamp-3 font-normal">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-neutral-200/60 dark:border-neutral-800/60">
                  <button
                    onClick={() => handleOpenDetail(project)}
                    className="text-neutral-950 dark:text-white font-medium text-xs hover:opacity-75 flex items-center gap-1 transition-opacity"
                  >
                    <span>Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                        title="View Code Repository"
                      >
                        <GitBranch className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium px-3 py-1 rounded-full shadow-none transition-opacity"
                      >
                        <span>Visit Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Detail Modal / Drawer */}
        {activeProject && (
          <div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={handleCloseDetail}
          >
            <div
              className="bg-white dark:bg-[#161617] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-neutral-200 dark:border-neutral-800 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={handleCloseDetail}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors backdrop-blur-md"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Cover Image */}
              <div className="relative h-64 sm:h-80 w-full bg-neutral-950">
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  {activeProject.category && (
                    <span className="bg-white/20 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full mb-2 inline-block">
                      {activeProject.category}
                    </span>
                  )}
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                {activeProject.clientType && (
                  <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                    <span className="font-medium text-neutral-900 dark:text-white">Client / Organization:</span>
                    <span>{activeProject.clientType}</span>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
                    Project Overview
                  </h4>
                  <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed font-normal">
                    {activeProject.description}
                  </p>
                </div>

                {activeProject.highlights && activeProject.highlights.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                      Key Technical Deliverables & Features
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
                    Technologies & Libraries
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-medium px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium px-5 py-2.5 rounded-full shadow-none transition-all"
                      >
                        <span>Open Live System</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-medium px-5 py-2.5 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                        <span>Repository</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      handleCloseDetail();
                      onNavigate('/contact');
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-neutral-950 dark:text-white font-medium text-xs hover:opacity-75 transition-opacity"
                  >
                    <span>Request a Similar Solution</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Call to Action */}
        <div className="mt-20 bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl p-8 sm:p-12 border border-neutral-200/60 dark:border-neutral-800/70 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-white mb-2 tracking-tight">
            Have a Specific Project in Mind?
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm max-w-xl mx-auto mb-6 font-normal">
            From educational portals and business management suites to offline LAN tools, our team is equipped to turn your requirements into reality.
          </p>
          <button
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium px-7 py-2.5 rounded-full text-xs transition-all shadow-none"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
