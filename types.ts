export enum Page {
  Home = 'home',
  About = 'about',
  Projects = 'projects',
}

export interface Project {
  title: string;
  description: string; // Short description for the card
  tags: string[];
  link?: string;
  thumbnail: string;
  // New detailed fields for the modal
  role: string;
  industry: string;
  problem: string;
  solution: string;
  outcome: string;
  publishedDate: string;
  detailImage: string[];
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}
