
import { ReactNode } from 'react';

export interface Project {
  id?: string;
  slug?: string;
  title: string;
  description: string;
  category?: 'Software & Apps' | 'Web Applications' | 'Networking & Infrastructure' | 'Servers & Systems' | 'Cybersecurity' | 'Educational & Management Systems';
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  clientType?: string;
  highlights?: string[];
}

export interface Skill {
  name: string;
  icon: ReactNode;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: ReactNode;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  deliverables: string[];
  targetAudience: string[];
  process: string[];
}

export interface CustomerSegment {
  id: string;
  title: string;
  description: string;
  solutions: string[];
  iconName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'Research Publication' | 'Research in Progress' | 'Technical Guide';
  description: string;
  url?: string;
  readTime?: string;
  publishedDate?: string;
  authors?: string;
  topics: string[];
}
