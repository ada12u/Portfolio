import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code,
  Globe,
  Wifi,
  Server,
  Headphones,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Building2,
  HeartHandshake,
  User,
  Layers,
  Cpu,
  CheckCircle2,
  Shield,
  TrendingUp,
  Handshake,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  HelpCircle,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import {
  COMPANY_INFO,
  CORE_SERVICES,
  CUSTOMER_SEGMENTS,
  WHY_CHOOSE_US,
  FAQS,
  COMPANY_PROJECTS,
} from '../data/companyData';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const ROTATING_HERO_WORDS = ['Business', 'Institution'];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroWordIndex, setHeroWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroWordIndex((prev) => (prev + 1) % ROTATING_HERO_WORDS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const featuredProjects = COMPANY_PROJECTS.slice(0, 4);

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Code':
        return <Code className="w-7 h-7" />;
      case 'Globe':
        return <Globe className="w-7 h-7" />;
      case 'Wifi':
        return <Wifi className="w-7 h-7" />;
      case 'Server':
        return <Server className="w-7 h-7" />;
      case 'Headphones':
        return <Headphones className="w-7 h-7" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7" />;
      default:
        return <Code className="w-7 h-7" />;
    }
  };

  const getSegmentIcon = (name: string) => {
    switch (name) {
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-amber-500" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-amber-500" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-amber-500" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-amber-500" />;
      case 'User':
        return <User className="w-6 h-6 text-amber-500" />;
      default:
        return <Briefcase className="w-6 h-6 text-amber-500" />;
    }
  };

  const getWhyIcon = (name: string) => {
    switch (name) {
      case 'Layers':
        return <Layers className="w-6 h-6 text-primary dark:text-accent" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-primary dark:text-accent" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-primary dark:text-accent" />;
      case 'Shield':
        return <Shield className="w-6 h-6 text-primary dark:text-accent" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-primary dark:text-accent" />;
      case 'Handshake':
        return <Handshake className="w-6 h-6 text-primary dark:text-accent" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-primary dark:text-accent" />;
    }
  };

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'TechSpaceNG | Technology Solutions & IT Services',
    url: 'https://techspacen.com.ng/',
    description: COMPANY_INFO.description,
    about: {
      '@type': 'Organization',
      name: 'TechSpaceNG',
      telephone: '+2348087124686',
      email: 'support@techspacen.com.ng',
      serviceArea: 'Nigeria',
    },
  };

  return (
    <div className="pt-20">
      <SEOHead
        title="TechSpaceNG | Technology Solutions & IT Services"
        description="TechSpaceNG provides software and app development, web development, networking, server management, cybersecurity, and IT support solutions."
        canonicalPath="/"
        schema={homeSchema}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-white dark:bg-[#050507] pt-28 pb-20 lg:pt-36 lg:pb-28 border-b border-black/[0.05] dark:border-white/[0.06]">
        {/* Subtle ambient blur */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-primary/[0.06] dark:from-amber-500/[0.04] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em] leading-[1.12]">
              Technology Solutions That Move Your{' '}
              <span className="inline-grid [grid-template-areas:'stack'] text-left align-baseline">
                {/* Invisible widest word placeholder keeps headline rock-solid without layout shifting */}
                <span className="invisible [grid-area:stack] pointer-events-none select-none">
                  Institution
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_HERO_WORDS[heroWordIndex]}
                    initial={{ opacity: 0, y: 16, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -16, filter: 'blur(3px)' }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="[grid-area:stack] text-amber-500 font-bold"
                  >
                    {ROTATING_HERO_WORDS[heroWordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              Forward
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal max-w-2xl mx-auto"
            >
              TechSpaceNG delivers reliable software, networking, infrastructure, cybersecurity, and IT solutions designed to help businesses and organizations work smarter, stay connected, and grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <button
                onClick={() => onNavigate('/contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium px-7 py-3 rounded-full text-xs transition-all shadow-none"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onNavigate('/services')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 font-medium px-7 py-3 rounded-full text-xs transition-all"
              >
                <span>Explore Services</span>
              </button>
            </motion.div>

            {/* Factual Core Pillars Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 pt-8 border-t border-neutral-200/70 dark:border-neutral-800/80 flex flex-wrap items-center justify-center gap-2"
            >
              {[
                'Custom Software',
                'Web Applications',
                'Enterprise Wi-Fi',
                'Server Architecture',
                'IT Maintenance',
                'Cybersecurity',
              ].map((pillar) => (
                <span
                  key={pillar}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200/60 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400"
                >
                  {pillar}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT TECHSPACENG BRIEF */}
      <section className="py-24 bg-[#fbfbfd] dark:bg-[#0a0a0c] overflow-hidden border-t border-black/[0.05] dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em] leading-tight">
                Engineering cohesive, dependable digital infrastructure.
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
                TechSpaceNG is a technology company engineered to solve the real operational challenges facing institutions, businesses, and enterprises in Nigeria and beyond.
              </p>
              <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                Instead of dealing with multiple fragmented vendors for code development, structured cabling, Wi-Fi deployment, and hardware repairs, TechSpaceNG provides cohesive, end-to-end technology solutions. We combine academic computational rigor with practical hands-on engineering to ensure your systems remain fast, secure, and always operational.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-1.5 text-neutral-950 dark:text-white font-medium hover:opacity-75 text-sm group transition-opacity"
                >
                  <span>Learn more about our approach</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800/80 p-8 sm:p-9 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
            >
              <h3 className="text-xl font-semibold text-neutral-950 dark:text-white mb-5 tracking-tight">
                What Sets TechSpaceNG Apart
              </h3>
              <ul className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300">
                <li className="flex items-start gap-3">
                  <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span><strong className="text-neutral-900 dark:text-white">Full Lifecycle Delivery:</strong> Requirements, UI/UX, software programming, network installation, and ongoing maintenance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span><strong className="text-neutral-900 dark:text-white">Infrastructure Grounding:</strong> Proven track record deploying on-premise servers (e.g. HPE ProLiant) and high-density campus Wi-Fi.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span><strong className="text-neutral-900 dark:text-white">Institutional-Grade Security:</strong> Secure credential management and role-based access control protecting critical organizational data.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES SECTION (Apple Bento Style) */}
      <section id="services" className="py-24 bg-white dark:bg-[#050507] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
              Our Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em]">
              Comprehensive Services
            </h2>
            <p className="mt-3 text-neutral-500 dark:text-neutral-400 text-base font-normal">
              Specialized technology engineering designed to support every tier of your digital operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl p-8 border border-neutral-200/60 dark:border-neutral-800/70 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white flex items-center justify-center mb-6 shadow-xs group-hover:scale-105 transition-transform">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-950 dark:text-white mb-2.5 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed mb-6 font-normal">
                    {service.shortDescription}
                  </p>
                  <div className="space-y-1.5 mb-6">
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                        <span className="w-1 h-1 rounded-full bg-neutral-400 dark:bg-neutral-600"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200/60 dark:border-neutral-800/80">
                  <button
                    onClick={() => onNavigate(`/services#${service.id}`)}
                    className="text-neutral-900 dark:text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-75 transition-opacity"
                  >
                    <span>View service scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium px-6 py-2.5 rounded-full text-xs transition-all shadow-none"
            >
              <span>View Detailed Service Scopes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. WHO WE SERVE SECTION */}
      <section className="py-24 bg-[#fbfbfd] dark:bg-[#0a0a0c] overflow-hidden border-t border-black/[0.05] dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
              Target Sectors
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em]">
              Tailored for Organizations
            </h2>
            <p className="mt-3 text-neutral-500 dark:text-neutral-400 text-base font-normal">
              Implementations engineered to the scale, operational environment, and compliance standards of each sector.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CUSTOMER_SEGMENTS.map((segment, index) => (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white dark:bg-[#161617] p-7 rounded-3xl border border-neutral-200/70 dark:border-neutral-800/80 shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-all"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0 text-neutral-800 dark:text-neutral-200">
                    {getSegmentIcon(segment.iconName)}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-950 dark:text-white tracking-tight">
                    {segment.title}
                  </h3>
                </div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed font-normal">
                  {segment.description}
                </p>
                <div className="space-y-1.5 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                  <div className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-1">
                    Common Deployments
                  </div>
                  {segment.solutions.map((sol, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{sol}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE TECHSPACENG (Apple Dark Atmosphere) */}
      <section className="py-24 bg-neutral-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
              Our Principles
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em]">
              Why Choose TechSpaceNG
            </h2>
            <p className="mt-3 text-neutral-400 text-base font-normal">
              Factual, dependable technology engineering rooted in practical operational outcomes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#161617] p-7 rounded-3xl border border-white/[0.08] transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-neutral-800 flex items-center justify-center mb-5 text-amber-400">
                  {getWhyIcon(item.iconName)}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS SECTION */}
      <section id="featured-portfolio" className="py-24 bg-white dark:bg-[#050507] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
                Proven Track Record
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em]">
                Featured Deployments
              </h2>
              <p className="mt-2 text-neutral-500 dark:text-neutral-400 text-base font-normal">
                Real software architectures and verified infrastructure solutions.
              </p>
            </div>
            <button
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center gap-1.5 text-neutral-950 dark:text-white font-medium hover:opacity-75 text-sm shrink-0 group transition-opacity"
            >
              <span>View all ({COMPANY_PROJECTS.length})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#f5f5f7] dark:bg-[#161617] rounded-3xl overflow-hidden border border-neutral-200/60 dark:border-neutral-800/70 flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-neutral-200 dark:bg-neutral-900">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {project.liveUrl && (
                      <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[11px] font-medium px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                        Live
                      </span>
                    )}
                    {project.category && (
                      <span className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <div className="p-7">
                    <h3 className="text-xl font-semibold text-neutral-950 dark:text-white mb-2 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed mb-4 font-normal">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-medium px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2 flex items-center justify-between border-t border-neutral-200/60 dark:border-neutral-800/60">
                  <button
                    onClick={() => onNavigate(`/portfolio/${project.slug || ''}`)}
                    className="text-neutral-950 dark:text-white font-medium text-xs hover:opacity-75 transition-opacity"
                  >
                    View Project Details
                  </button>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-xs font-medium"
                      >
                        GitHub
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
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium px-7 py-2.5 rounded-full text-xs transition-all shadow-none"
            >
              <span>Browse All Portfolio Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 bg-[#fbfbfd] dark:bg-[#0a0a0c] border-t border-black/[0.05] dark:border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Questions & Answers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-neutral-500 dark:text-neutral-400 text-base font-normal">
              Clear, factual answers about TechSpaceNG services and technical capabilities.
            </p>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#161617] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full text-left p-5 sm:p-6 font-medium text-neutral-950 dark:text-white flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base tracking-tight">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'transform rotate-180 text-neutral-900 dark:text-white' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal border-t border-neutral-100 dark:border-neutral-800/60 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER (Apple Minimalist) */}
      <section className="py-24 bg-neutral-950 text-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-tight">
              Let's Build Something Dependable Together
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed font-normal">
              Whether you need custom web or software development, school result verification, an on-premise local server, or enterprise Wi-Fi deployment, TechSpaceNG is ready to partner with you.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => onNavigate('/contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-neutral-950 hover:bg-neutral-100 font-medium px-7 py-3 rounded-full text-xs transition-all shadow-none"
              >
                <span>Contact Us Today</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-neutral-700 text-neutral-200 hover:bg-neutral-900 font-medium px-7 py-3 rounded-full text-xs transition-all"
              >
                <span>Call: {COMPANY_INFO.phoneFormatted}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
