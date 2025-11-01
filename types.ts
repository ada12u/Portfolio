
import { ReactNode } from 'react';

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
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
