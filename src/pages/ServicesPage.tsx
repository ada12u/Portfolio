import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Code,
  Globe,
  Wifi,
  Server,
  Headphones,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CORE_SERVICES, COMPANY_PROJECTS } from '../data/companyData';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    // Check if hash exists in URL and scroll to it
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, []);

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Code':
        return <Code className="w-8 h-8" />;
      case 'Globe':
        return <Globe className="w-8 h-8" />;
      case 'Wifi':
        return <Wifi className="w-8 h-8" />;
      case 'Server':
        return <Server className="w-8 h-8" />;
      case 'Headphones':
        return <Headphones className="w-8 h-8" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8" />;
      default:
        return <Code className="w-8 h-8" />;
    }
  };

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Technology & IT Services | TechSpaceNG',
    url: 'https://techspacen.com.ng/services',
    description: 'Explore TechSpaceNG services: custom software development, web design, enterprise networking, server installation, IT maintenance, and cybersecurity.',
    hasPart: CORE_SERVICES.map((s) => ({
      '@type': 'Service',
      name: s.title,
      description: s.shortDescription,
      provider: {
        '@type': 'Organization',
        name: 'TechSpaceNG',
        url: 'https://techspacen.com.ng/',
      },
    })),
  };

  return (
    <div className="pt-24 pb-20 bg-white dark:bg-[#050507] min-h-screen">
      <SEOHead
        title="Technology & IT Services | TechSpaceNG"
        description="Explore TechSpaceNG services: custom software development, web engineering, enterprise networking, server management, IT support, and cybersecurity."
        canonicalPath="/services"
        schema={servicesSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Services', path: '/services' }]} onNavigate={onNavigate} />

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
            Engineering Capabilities
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em] leading-tight">
            Services & Expertise
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
            TechSpaceNG delivers tailored technology engineering across six specialized pillars, solving real organizational challenges with dependability and technical precision.
          </p>
        </motion.div>

        {/* Quick Service Anchor Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16 flex flex-wrap justify-center gap-2"
        >
          {CORE_SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#f5f5f7] dark:bg-[#161617] text-neutral-600 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-800/70 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-all"
            >
              {service.title}
            </a>
          ))}
        </motion.div>

        {/* Detailed Service Cards */}
        <div className="space-y-12">
          {CORE_SERVICES.map((service, index) => {
            // Find relevant projects in portfolio
            const relevantProjects = COMPANY_PROJECTS.filter((p) => {
              if (service.id === 'software-app-development') {
                return p.category === 'Software & Apps' || p.category === 'Educational & Management Systems';
              }
              if (service.id === 'web-development') {
                return p.category === 'Web Applications' || p.tags.includes('React');
              }
              if (service.id === 'networking-wifi-solutions' || service.id === 'server-installation-management') {
                return p.id === 'officeconnect';
              }
              if (service.id === 'cybersecurity') {
                return p.id === 'statement-of-result-verification';
              }
              return false;
            }).slice(0, 2);

            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="scroll-mt-28 bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl p-8 sm:p-10 border border-neutral-200/60 dark:border-neutral-800/70"
              >
                <div className="grid lg:grid-cols-12 gap-10">
                  {/* Left Column: Core Info */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-13 h-13 rounded-2xl bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white flex items-center justify-center shrink-0 shadow-xs">
                        {getServiceIcon(service.iconName)}
                      </div>
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                          Capability 0{index + 1}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-white tracking-tight">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
                      {service.fullDescription}
                    </p>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                        Technical Scope & Deliverables
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {service.deliverables.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-600 dark:text-neutral-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Typical Workflow */}
                    <div className="pt-4 border-t border-neutral-200/60 dark:border-neutral-800/70">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                        Implementation Process
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {service.process.map((step, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200/50 dark:border-neutral-800/50 text-center">
                            <div className="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 mb-0.5">
                              0{idx + 1}
                            </div>
                            <div className="text-xs font-medium text-neutral-800 dark:text-neutral-200 leading-tight">
                              {step}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-4">
                      <button
                        onClick={() => onNavigate('/contact')}
                        className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium px-6 py-2.5 rounded-full text-xs transition-all shadow-none"
                      >
                        <span>Inquire About {service.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Target Sectors & Related Case Studies */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-white dark:bg-neutral-900/60 p-6 sm:p-8 rounded-2xl border border-neutral-200/60 dark:border-neutral-800/60">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3 flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-neutral-500" />
                        <span>Recommended For</span>
                      </h3>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {service.targetAudience.map((aud, idx) => (
                          <span
                            key={idx}
                            className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-medium px-3 py-1 rounded-full"
                          >
                            {aud}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Relevant Live Work */}
                    {relevantProjects.length > 0 && (
                      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/60">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                          Related Deployments
                        </h4>
                        <div className="space-y-2.5">
                          {relevantProjects.map((p) => (
                            <div
                              key={p.title}
                              className="bg-[#f5f5f7] dark:bg-neutral-800/80 p-3.5 rounded-xl border border-neutral-200/50 dark:border-neutral-700/50 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <h5 className="font-semibold text-xs text-neutral-950 dark:text-white truncate">
                                  {p.title}
                                </h5>
                                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate font-normal">
                                  {p.category}
                                </p>
                              </div>
                              <button
                                onClick={() => onNavigate(`/portfolio/${p.slug || ''}`)}
                                className="text-neutral-950 dark:text-white font-medium text-xs shrink-0 inline-flex items-center gap-1 hover:opacity-75 transition-opacity"
                              >
                                <span>Details</span>
                                <ExternalLink className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 bg-neutral-950 text-white rounded-3xl p-8 sm:p-12 text-center border border-white/[0.08]">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-2 tracking-tight">
            Have a Specific Technical Need Not Listed Here?
          </h2>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto mb-6 font-normal">
            We routinely design bespoke technology architectures for specialized industry workflows. Tell us about your project.
          </p>
          <button
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 bg-white text-neutral-950 hover:bg-neutral-100 font-medium px-7 py-2.5 rounded-full text-xs transition-all shadow-none"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
