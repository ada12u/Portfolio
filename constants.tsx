import React from 'react';
import { Project, Skill, SocialLink } from './types';

// Icons as React Components for better control and performance
const HtmlIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>;
const CssIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>;
const JsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>;
const NodeJsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2zM12 18V6"/></svg>;
const MongoDbIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/></svg>;
const PythonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>;
const TensorFlowIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3zM9 9h6v6H9z"/></svg>;
const ReactIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48 0a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>;

export const PROJECTS: Project[] = [
  {
    title: 'TechPro - Product Management System',
    description: 'A comprehensive product management workspace engineered for techies and developers. Features real-time workspace analytics, project tracking, markdown notes, document vault, and role management.',
    imageUrl: 'https://ik.imagekit.io/7ionywppdm/techpro.png',
    tags: ['React', 'TypeScript', 'Product Management', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://techpro-ruby.vercel.app/',
    githubUrl: 'https://github.com',
  },
  {
    title: 'Statement of Result Issuance & Verification System',
    description: 'The official digital platform for Federal College of Education (Technical) Bichi. Enables real-time, institutional-grade security verification for academic credentials and statement of results.',
    imageUrl: 'https://ik.imagekit.io/7ionywppdm/Statement.png',
    tags: ['React', 'Credential Verification', 'Security', 'Node.js', 'Portal'],
    liveUrl: 'https://result-ten-nu.vercel.app/',
    githubUrl: 'https://github.com',
  },
  {
    title: 'OfficeConnect - LAN File Sharing & Conferencing',
    description: 'A locally hosted file sharing and internal communication suite built for ICT teams. Includes high-speed LAN file transfer, voice & video conferencing, correspondence management, and audit logs.',
    imageUrl: 'https://ik.imagekit.io/7ionywppdm/officeconnect.png',
    tags: ['LAN Storage', 'Voice & Video Conferencing', 'File Sharing', 'React', 'Node.js'],
    githubUrl: 'https://github.com',
  },
  {
    title: 'School Management System',
    description: 'A comprehensive system for managing student records, grades, attendance, and school finances. Built with a focus on usability for administrators and teachers.',
    imageUrl: 'https://i.imgur.com/XEiIjfy.png',
    tags: ['Node.js', 'Express', 'MongoDB', 'React'],
    githubUrl: 'https://github.com',
  },
  {
    title: 'Cooperative Management Portal',
    description: 'A secure portal for cooperative societies to manage members, contributions, loans, and dividends. Features role-based access control and detailed reporting.',
    imageUrl: 'https://i.imgur.com/SMs2OHU.png',
    tags: ['Python', 'Django', 'PostgreSQL', 'JavaScript'],
    githubUrl: 'https://github.com',
  },
  {
    title: 'CBT Examination System',
    description: 'A robust computer-based testing platform with features like timed exams, question randomization, automatic grading, and performance analytics.',
    imageUrl: 'https://i.imgur.com/F7SHytk.png',
    tags: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
    githubUrl: 'https://github.com',
  },
  {
    title: 'Tax Management Application',
    description: 'A user-friendly application to help individuals and small businesses calculate, track, and manage their tax obligations efficiently.',
    imageUrl: 'https://i.imgur.com/pP1Jb8v.png',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Firebase'],
    githubUrl: 'https://github.com',
  },
];

export const SKILLS: Skill[] = [
  { name: 'HTML', icon: <HtmlIcon /> },
  { name: 'CSS', icon: <CssIcon /> },
  { name: 'JavaScript', icon: <JsIcon /> },
  { name: 'Node.js', icon: <NodeJsIcon /> },
  { name: 'MongoDB', icon: <MongoDbIcon /> },
  { name: 'Python', icon: <PythonIcon /> },
  { name: 'TensorFlow', icon: <TensorFlowIcon /> },
  { name: 'React', icon: <ReactIcon /> },
];

export const SOCIAL_LINKS: SocialLink[] = [
    { name: 'GitHub', url: 'https://github.com', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> },
    { name: 'ResearchGate', url: 'https://researchgate.net', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> },
];

export const NAV_LINKS = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#research', label: 'Research' },
    { href: '#contact', label: 'Contact' },
];