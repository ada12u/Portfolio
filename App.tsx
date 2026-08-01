import React, { useState, useEffect, useRef, ReactNode, FC } from 'react';
import { Project, Skill } from './types';
import { PROJECTS, SKILLS, SOCIAL_LINKS, NAV_LINKS } from './constants';

// Custom hook for detecting if an element is on screen
const useOnScreen = <T extends Element,>(ref: React.RefObject<T>, options: IntersectionObserverInit = { threshold: 0.1 }): boolean => {
    const [isIntersecting, setIntersecting] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIntersecting(true);
                observer.unobserve(entry.target);
            }
        }, options);

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, options]);

    return isIntersecting;
};

// AnimatedSection Wrapper Component
interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
}
const AnimatedSection: FC<AnimatedSectionProps> = ({ children, className = '', id }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isOnScreen = useOnScreen(ref);

    return (
        <section
            id={id}
            ref={ref}
            className={`py-20 px-4 md:px-8 lg:px-16 transform transition-all duration-1000 ease-out ${className} ${
                isOnScreen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
            <div className="max-w-6xl mx-auto">{children}</div>
        </section>
    );
};

// Header Component
interface HeaderProps {
    isDarkMode: boolean;
    toggleDarkMode: () => void;
}
const Header: FC<HeaderProps> = ({ isDarkMode, toggleDarkMode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false); // Close mobile menu on click
    };

    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-darkBg/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a href="#" onClick={handleLogoClick} className="text-2xl font-bold text-primary dark:text-white">TechspaceNG</a>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {NAV_LINKS.map(link => (
                                <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-accent font-medium px-3 py-2 rounded-md transition-colors">{link.label}</a>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center">
                         <button onClick={toggleDarkMode} className="p-2 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            {isDarkMode ? '☀️' : '🌙'}
                        </button>
                        <div className="-mr-2 flex md:hidden ml-2">
                            <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none">
                                <span className="sr-only">Open main menu</span>
                                {isOpen ? '✖️' : '☰'}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-darkBg">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {NAV_LINKS.map(link => (
                            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-accent block px-3 py-2 rounded-md text-base font-medium">{link.label}</a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

// Hero Component
const Hero: FC = () => {
    const roles = ['Software Developer', 'Educator', 'Researcher'];
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const type = () => {
            const currentRole = roles[roleIndex];
            const updatedText = isDeleting
                ? currentRole.substring(0, text.length - 1)
                : currentRole.substring(0, text.length + 1);

            setText(updatedText);

            if (!isDeleting && updatedText === currentRole) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && updatedText === '') {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }
        };

        const timer = setTimeout(type, isDeleting ? 75 : 150);
        return () => clearTimeout(timer);
    }, [text, isDeleting, roleIndex]);
    
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-darkBg text-center px-4">
            <div className="animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-bold text-primary dark:text-white">Augustine Ada Okewu</h1>
                <p className="mt-4 text-xl md:text-2xl font-light text-slate-700 dark:text-slate-300">
                    <span className="text-accent font-semibold">{text}</span>
                    <span className="animate-pulse">|</span>
                </p>
                <p className="mt-6 max-w-2xl mx-auto text-slate-600 dark:text-slate-400">
                    Crafting innovative solutions through code, nurturing minds through education, and pushing boundaries through research.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="bg-primary text-white font-semibold py-3 px-8 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105">View My Work</a>
                    <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="bg-transparent border-2 border-primary text-primary dark:border-accent dark:text-accent font-semibold py-3 px-8 rounded-full hover:bg-primary hover:text-white dark:hover:bg-accent dark:hover:text-darkBg transition-all">Contact Me</a>
                </div>
            </div>
        </section>
    );
};


// SectionTitle Component
const SectionTitle: FC<{ children: ReactNode }> = ({ children }) => (
    <h2 className="text-3xl md:text-4xl font-bold text-center text-primary dark:text-white mb-12">
        {children}
        <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded"></div>
    </h2>
);

// About Component
const About: FC = () => (
    <AnimatedSection id="about" className="bg-white dark:bg-slate-800/20">
        <SectionTitle>About Me</SectionTitle>
        <div className="grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-2">
                <img src="https://i.imgur.com/qNy22FM.jpeg" alt="Augustine Ada Okewu" className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover object-top shadow-2xl mx-auto border-4 border-accent" />
            </div>
            <div className="md:col-span-3 text-slate-700 dark:text-slate-300 space-y-4 text-left">
                <p>Hello! I'm Augustine, a passionate software developer, a certified educator, and a dedicated researcher with a drive for creating impactful technology and fostering knowledge.</p>
                <p>I hold a BSc in Computer Science and IT, an NCE in Computer Science/Biology, and I am currently pursuing an MSc. With over 6 years of teaching experience and TRCN certification, I bridge the gap between theoretical concepts and practical application.</p>
                <p>My core research interest lies in the application of Machine Learning for predictive maintenance in Industrial IoT (IIoT) systems, aiming to enhance efficiency and reliability in industrial processes.</p>
            </div>
        </div>
    </AnimatedSection>
);

// Projects Component
const ProjectCard: FC<{ project: Project }> = ({ project }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden group transform transition-transform duration-300 hover:-translate-y-2 flex flex-col justify-between">
        <div>
            <div className="overflow-hidden relative">
                 <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-52 object-cover object-top group-hover:opacity-90 transition-all duration-500 group-hover:scale-105" 
                 />
                 {project.liveUrl && (
                    <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                        Live App
                    </span>
                 )}
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-primary dark:text-white mb-2">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                        <span key={tag} className="bg-primary/10 text-primary dark:bg-accent/20 dark:text-accent text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
            </div>
        </div>
        <div className="px-6 pb-6 pt-0 flex justify-end items-center space-x-4 border-t border-slate-100 dark:border-slate-700/50 mt-auto pt-4">
            {project.githubUrl && (
                <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-accent font-medium text-sm flex items-center gap-1 transition-colors"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                    GitHub
                </a>
            )}
            {project.liveUrl && (
                <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-primary hover:bg-opacity-90 text-white font-medium text-sm px-4 py-2 rounded-full flex items-center gap-1.5 shadow-sm hover:shadow transition-all transform hover:scale-105"
                >
                    <span>Visit Live Site</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                </a>
            )}
        </div>
    </div>
);
const Projects: FC = () => (
    <AnimatedSection id="projects" className="bg-slate-50 dark:bg-darkBg">
        <SectionTitle>My Projects</SectionTitle>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map(project => (
                <ProjectCard key={project.title} project={project} />
            ))}
        </div>
    </AnimatedSection>
);

// Skills Component
const SkillItem: FC<{ skill: Skill }> = ({ skill }) => (
    <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-xl transition-shadow transform hover:scale-105 duration-300">
        <div className="text-accent text-4xl mb-3">{skill.icon}</div>
        <p className="font-semibold text-slate-700 dark:text-slate-200">{skill.name}</p>
    </div>
);
const Skills: FC = () => (
    <AnimatedSection id="skills" className="bg-white dark:bg-slate-800/20">
        <SectionTitle>Skills & Technologies</SectionTitle>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {SKILLS.map(skill => (
                <SkillItem key={skill.name} skill={skill} />
            ))}
        </div>
    </AnimatedSection>
);

// Research Component
const Research: FC = () => (
    <AnimatedSection id="research" className="bg-slate-50 dark:bg-darkBg">
        <SectionTitle>Research & Publications</SectionTitle>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Published Work Card */}
            <div className="p-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg text-center flex flex-col justify-between">
                <div>
                    <h3 className="text-2xl font-semibold text-primary dark:text-white">Published Work</h3>
                    <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">
                        “A COMPARATIVE STUDY OF SORTING ALGORITHMS EFFICIENCY AND PERFORMANCE IN NIGERIAN DATA SYSTEMS”
                    </p>
                </div>
                <a 
                    href="https://www.researchgate.net/publication/391595677_A_COMPARATIVE_STUDY_OF_SORTING_ALGORITHMS_EFFICIENCY_AND_PERFORMANCE_IN_NIGERIAN_DATA_SYSTEMS?_tp=eyJjb250ZXh0Ijp7InBhZ2UiOiJwcm9maWxlIiwicHJldmlvdXNQYWdlIjpudWxsLCJwb3NpdGlvbiI6InBhZ2VDb250ZW50In19" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="mt-6 inline-block text-accent hover:underline font-semibold"
                >
                    Read on ResearchGate
                </a>
            </div>

            {/* Current Focus Card */}
            <div className="p-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg text-center flex flex-col justify-between">
                <div>
                    <h3 className="text-2xl font-semibold text-primary dark:text-white">Current Focus</h3>
                    <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">
                        “Enhancing Machine Learning Models for Predictive Maintenance in Industrial IoT Systems”
                    </p>
                    <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm">
                        This ongoing research aims to develop more accurate and efficient predictive models to minimize downtime and optimize maintenance schedules in smart manufacturing environments.
                    </p>
                </div>
            </div>
        </div>
    </AnimatedSection>
);

// Contact Component
const Contact: FC = () => {
    return (
        <AnimatedSection id="contact" className="bg-white dark:bg-slate-800/20">
            <SectionTitle>Get In Touch</SectionTitle>
            <div className="max-w-2xl mx-auto text-center">
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision. Feel free to reach out.
                </p>
                <form 
                    action="mailto:techspace544@gmail.com" 
                    method="POST"
                    encType="text/plain"
                    className="space-y-6"
                >
                    <div>
                        <input 
                            type="text" 
                            name="name"
                            placeholder="Your Name"
                            required
                            className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                    </div>
                    <div>
                         <input 
                            type="email" 
                            name="email"
                            placeholder="Your Email"
                            required
                            className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-accent"
                         />
                    </div>
                    <div>
                        <textarea 
                            name="message"
                            placeholder="Your Message" 
                            rows={5}
                            required
                            className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-accent"
                        ></textarea>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="bg-primary text-white font-semibold py-3 px-8 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 w-full md:w-auto"
                    >
                        Send Message
                    </button>
                </form>
            
                <div className="mt-12">
                     <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-slate-600 dark:text-slate-400">
                        <a href="mailto:techspace544@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                            techspace544@gmail.com
                        </a>
                         <a href="tel:08067512039" className="flex items-center gap-2 hover:text-accent transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            08067512039
                        </a>
                    </div>

                    <p className="mt-8 text-slate-700 dark:text-slate-300">Connect with me on social media:</p>
                    <div className="flex justify-center space-x-6 mt-4">
                       {SOCIAL_LINKS.map(link => (
                            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-accent transition-colors transform hover:scale-125">
                                {link.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </AnimatedSection>
    );
};

// Footer Component
const Footer: FC = () => (
    <footer className="bg-primary dark:bg-darkBg text-white py-8">
        <div className="max-w-6xl mx-auto text-center px-4">
            <div className="flex justify-center space-x-6 mb-4">
                 {SOCIAL_LINKS.map(link => (
                    <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-accent transition-colors">
                        {link.icon}
                    </a>
                ))}
            </div>
            <p className="text-slate-400">&copy; {new Date().getFullYear()} Augustine Ada Okewu. All Rights Reserved.</p>
        </div>
    </footer>
);

// Main App Component
const App: FC = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    return (
        <div className="bg-slate-50 dark:bg-darkBg font-sans text-slate-800 dark:text-slate-200">
            <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            <main>
                <Hero />
                <About />
                <Projects />
                <Skills />
                <Research />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default App;