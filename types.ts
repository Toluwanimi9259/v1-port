export interface Project {
  title: string;
  description: string; // Short description for the card
  tags: string[];
  link?: string;
  thumbnail: string;
  // New detailed fields for the modal
  industry: string;
  problem: string;
  solution: string;
  outcome: string;
  publishedDate: string;
  detailImage: string[];
}

export interface Experience {
  title: string;
  company: string;
  date: string;
  description: string[];
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}
