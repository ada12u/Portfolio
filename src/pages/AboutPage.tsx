import React from 'react';
import {
  CheckCircle2,
  Shield,
  Zap,
  Target,
  Eye,
  Award,
  BookOpen,
  ArrowRight,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_INFO, CORE_SERVICES } from '../data/companyData';
import { SKILLS, SOCIAL_LINKS } from '../../constants';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About TechSpaceNG | Technology Solutions Company',
    url: 'https://techspacen.com.ng/about',
    description: 'Learn about TechSpaceNG, our mission, vision, leadership, and technology competencies across software, networking, servers, and cybersecurity.',
    mainEntity: {
      '@type': 'Organization',
      name: 'TechSpaceNG',
      founder: {
        '@type': 'Person',
        name: COMPANY_INFO.founder.name,
        jobTitle: COMPANY_INFO.founder.role,
        alumniOf: 'BSc Computer Science & IT',
      },
    },
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-darkBg min-h-screen">
      <SEOHead
        title="About TechSpaceNG | Technology Solutions Company"
        description="Learn about TechSpaceNG, our mission, vision, leadership, and technology competencies across software, networking, servers, and cybersecurity."
        canonicalPath="/about"
        schema={aboutSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'About Us', path: '/about' }]} onNavigate={onNavigate} />

        {/* Hero Banner */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-block text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-accent mb-2">
            Company Overview
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About TechSpaceNG
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            We are an engineering-driven technology company dedicated to building robust software, rock-solid network infrastructure, and scalable IT systems for organizations across Nigeria.
          </p>
        </div>

        {/* Mission, Vision & Values */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-accent/15 text-primary dark:text-accent flex items-center justify-center mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              To empower African businesses, schools, and organizations with dependable, high-performance technology solutions that eliminate operational friction, secure critical data, and foster long-term growth.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-5">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Our Vision
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              To be the most trusted technology partner in the region, recognized for engineering excellence in software architecture, resilient local infrastructure, and responsive technical support.
            </p>
          </div>
        </div>

        {/* Our Approach */}
        <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-8 sm:p-12 border border-slate-200 dark:border-slate-700/60 mb-20 shadow-sm">
          <div className="max-w-3xl">
            <div className="inline-block text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-accent mb-2">
              Our Principles
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
              How We Deliver Value
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              At TechSpaceNG, we reject fragile fixes. We apply rigorous engineering standards to both software and physical infrastructure, ensuring that every portal, server rack, or wireless access point performs consistently under high operational load.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 pt-4">
            <div className="flex gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 h-fit">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  Built-in Security
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Every software build and network configuration complies with strict access controls, encryption, and data safety best practices.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 shrink-0 h-fit">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  High Availability
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  We engineer systems with low failure rates, local redundancy, and automated backup routines to prevent costly downtime.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 shrink-0 h-fit">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  Practical Usability
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  We build intuitive user interfaces and provide clear technical documentation so non-technical staff can comfortably operate the system.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership & Founder Spotlight */}
        <div className="bg-gradient-to-r from-primary/5 via-slate-100 to-amber-500/5 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200 dark:border-slate-700/60 mb-20">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center lg:text-left">
              <div className="relative inline-block">
                <img
                  src={COMPANY_INFO.founder.avatarUrl}
                  alt={COMPANY_INFO.founder.name}
                  referrerPolicy="no-referrer"
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover shadow-xl border-4 border-white dark:border-slate-800 mx-auto"
                />
                <span className="absolute -bottom-3 right-4 bg-primary dark:bg-accent text-white dark:text-darkBg text-xs font-bold px-3 py-1 rounded-full shadow">
                  Leadership
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-accent">
                <Award className="w-4 h-4" />
                <span>Leadership & Founder Spotlight</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {COMPANY_INFO.founder.name}
              </h2>
              <p className="text-sm font-semibold text-primary dark:text-accent">
                {COMPANY_INFO.founder.role} • {COMPANY_INFO.founder.credentials}
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Augustine Ada Okewu founded TechSpaceNG with the conviction that Nigerian institutions and businesses deserve world-class software engineering and infrastructure management. Holding a Bachelor of Science in Computer Science & Information Technology, TRCN educator certification, and active research engagement in algorithm optimization and industrial machine learning, Augustine spearheads the technical direction and architecture of all major client engagements.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-amber-500" />
                  <span>Published Researcher on ResearchGate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-amber-500" />
                  <span>6+ Years Engineering Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Competencies & Technologies (Preserving SKILLS) */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-block text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-accent mb-2">
              Engineering Stack
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Technologies We Master
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm">
              We leverage battle-tested programming languages, frameworks, and computational tools.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700/60 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:scale-105 transition-transform"
              >
                <div className="text-primary dark:text-accent">
                  {skill.icon}
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-primary dark:bg-slate-800 text-white rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Want to Discuss a Project With Our Team?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
            Get in touch directly with our lead developers and infrastructure engineers to review your requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 text-slate-950 font-bold px-8 py-3 rounded-xl hover:bg-amber-400 transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/portfolio')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-slate-400 text-white px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              <span>View Past Work</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
