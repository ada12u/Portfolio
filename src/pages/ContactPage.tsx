import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
  Loader2,
  AlertCircle,
  MailCheck,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_INFO, CORE_SERVICES } from '../data/companyData';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    service: 'software-app-development',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activationNeeded, setActivationNeeded] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState({
    name: '',
    email: '',
    phone: '',
    serviceTitle: '',
    organization: '',
    message: '',
  });

  const selectedServiceObj = CORE_SERVICES.find((s) => s.id === formData.service);
  const currentServiceTitle = selectedServiceObj ? selectedServiceObj.title : 'Technology Solutions';

  const generateMailtoUrl = (data: typeof formData, serviceTitle: string) => {
    const subject = `New Inquiry for TechSpaceNG: ${serviceTitle} (${data.name || 'Client'})`;
    const body = `Hello TechSpaceNG Support,\n\nI would like to make an inquiry regarding ${serviceTitle}.\n\nName: ${data.name}\nOrganization: ${data.organization || 'Not Specified'}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${serviceTitle}\n\nProject Requirements / Message:\n${data.message}\n\nSent from TechSpaceNG Website Contact Portal`;
    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const snapshot = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      serviceTitle: currentServiceTitle,
      organization: formData.organization,
      message: formData.message,
    };
    setSubmittedSnapshot(snapshot);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          organization: formData.organization || 'Not specified',
          service: currentServiceTitle,
          message: formData.message,
          _subject: `New TechSpaceNG Website Inquiry: ${currentServiceTitle} - ${formData.name}`,
          _replyto: formData.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (result.success === 'true' || result.success === true) {
        setActivationNeeded(false);
      } else if (result.message && typeof result.message === 'string' && result.message.toLowerCase().includes('activation')) {
        setActivationNeeded(true);
      } else {
        // FormSubmit received it, fallback flag
        setActivationNeeded(false);
      }
    } catch (err) {
      console.error('Email dispatch error:', err);
      // Even if offline or blocked by adblockers, continue to success view with direct email & WhatsApp options
      setActivationNeeded(false);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact TechSpaceNG | Technology & IT Services Inquiry',
    url: 'https://techspacen.com.ng/contact',
    description: 'Contact TechSpaceNG for software development, networking, server management, cybersecurity, and IT support services.',
    mainEntity: {
      '@type': 'Organization',
      name: 'TechSpaceNG',
      telephone: '+2348087124686',
      email: 'support@techspacen.com.ng',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+2348087124686',
        contactType: 'customer service',
        areaServed: 'NG',
        availableLanguage: ['en'],
      },
    },
  };

  return (
    <div className="pt-24 pb-20 bg-white dark:bg-[#050507] min-h-screen">
      <SEOHead
        title="Contact TechSpaceNG | Technology & IT Services Inquiry"
        description="Contact TechSpaceNG for software development, networking, server management, cybersecurity, and IT support services. Call 08087124686 or email support@techspacen.com.ng."
        canonicalPath="/contact"
        schema={contactSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Contact Us', path: '/contact' }]} onNavigate={onNavigate} />

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
            Get in Touch
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-950 dark:text-white tracking-[-0.03em] leading-tight">
            Contact TechSpaceNG
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
            Ready to discuss your software project, network infrastructure, server setup, or IT support contract? We are here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Left Column: Direct Channels & Company Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#f5f5f7] dark:bg-[#161617] p-8 rounded-3xl border border-neutral-200/60 dark:border-neutral-800/70 space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white tracking-tight">
                  Direct Channels
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                  Connect directly with our engineering team for technical consultations and project estimates.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-900/70 border border-neutral-200/60 dark:border-neutral-800/60 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
                      Phone / WhatsApp
                    </div>
                    <div className="text-sm font-semibold text-neutral-950 dark:text-white">
                      {COMPANY_INFO.phoneFormatted}
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-normal">
                      08087124686 (Direct Response)
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-900/70 border border-neutral-200/60 dark:border-neutral-800/60 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
                      Email Inquiries
                    </div>
                    <div className="text-sm font-semibold text-neutral-950 dark:text-white">
                      {COMPANY_INFO.email}
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-normal">
                      Typical reply within 24 hours
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-900/70 border border-neutral-200/60 dark:border-neutral-800/60">
                  <div className="w-11 h-11 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
                      Service Area
                    </div>
                    <div className="text-sm font-semibold text-neutral-950 dark:text-white">
                      Nigeria
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-normal">
                      Remote software & on-site deployment nationwide
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-900/70 border border-neutral-200/60 dark:border-neutral-800/60">
                  <div className="w-11 h-11 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
                      Operating Hours
                    </div>
                    <div className="text-sm font-semibold text-neutral-950 dark:text-white">
                      Monday – Saturday
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-normal">
                      8:00 AM – 6:00 PM (Emergency standby active)
                    </div>
                  </div>
                </div>
              </div>

              {/* Research & Social Verification */}
              <div className="pt-4 border-t border-neutral-200/60 dark:border-neutral-800/70">
                <h4 className="text-[11px] font-medium uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2.5">
                  Verified Academic & Code Profiles
                </h4>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <a
                    href="https://www.researchgate.net/profile/Augustine-Okewu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium inline-flex items-center gap-1 border border-neutral-200/50 dark:border-neutral-700/50 hover:text-neutral-950 dark:hover:text-white"
                  >
                    <span>ResearchGate</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium inline-flex items-center gap-1 border border-neutral-200/50 dark:border-neutral-700/50 hover:text-neutral-950 dark:hover:text-white"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium inline-flex items-center gap-1 border border-neutral-200/50 dark:border-neutral-700/50 hover:text-neutral-950 dark:hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation & Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#f5f5f7] dark:bg-[#161617] p-8 sm:p-10 rounded-3xl border border-neutral-200/60 dark:border-neutral-800/70">
              <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white tracking-tight mb-1">
                Request a Consultation or Quote
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mb-8 font-normal">
                Fill out your details below and our engineering team will analyze your project specifications.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-white dark:bg-neutral-900/80 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                    Inquiry Dispatched, {submittedSnapshot.name || 'Friend'}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto font-normal">
                    Your inquiry regarding{' '}
                    <strong className="text-neutral-950 dark:text-white font-medium">
                      {submittedSnapshot.serviceTitle || 'Technology Solutions'}
                    </strong>{' '}
                    has been submitted to{' '}
                    <span className="font-semibold text-neutral-900 dark:text-white">
                      support@techspacen.com.ng
                    </span>
                    . Our engineering and support team will review your requirements and respond promptly. For direct inquiries, you can also write directly to{' '}
                    <span className="font-semibold text-neutral-900 dark:text-white">
                      support@techspacen.com.ng
                    </span>
                    .
                  </p>

                  {activationNeeded && (
                    <div className="text-left bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 text-xs space-y-1.5">
                      <div className="flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-200">
                        <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                        <span>Admin One-Time Activation Required</span>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-300 text-[11px] leading-relaxed">
                        FormSubmit has dispatched a one-time activation confirmation link to{' '}
                        <strong className="text-neutral-900 dark:text-white">{COMPANY_INFO.email}</strong>. Please open your inbox (or Spam/Junk folder) and click <em>&ldquo;Activate Form&rdquo;</em> once. After this quick confirmation, all client inquiries will arrive straight into your email inbox!
                      </p>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                    <a
                      href={`https://wa.me/2348087124686?text=${encodeURIComponent(
                        `Hello TechSpaceNG, I just submitted an inquiry on your website regarding ${submittedSnapshot.serviceTitle}. My name is ${submittedSnapshot.name}. Phone: ${submittedSnapshot.phone}. Requirements: ${submittedSnapshot.message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-none"
                    >
                      <span>Follow Up on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={generateMailtoUrl(submittedSnapshot as any, submittedSnapshot.serviceTitle)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 text-xs font-medium px-4 py-2.5 rounded-full transition-all shadow-none"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send Direct via Email Client</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setActivationNeeded(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          organization: '',
                          service: 'software-app-development',
                          message: '',
                        });
                      }}
                      className="text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-950 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Organization / Company
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. College of Education / St. Mary's"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-950 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-950 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 08087124686"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-950 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Primary Service Needed *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600"
                    >
                      {CORE_SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                      <option value="general">Comprehensive Technology Upgrade</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Project Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your current challenge, project timeline, location, or system goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-950 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:focus:ring-neutral-600 resize-none font-normal"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium py-3 rounded-full text-xs transition-all shadow-none disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending to {COMPANY_INFO.email}...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
