import { Project, Experience } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '#home' },
  { name: 'About', path: '#about' },
  { name: 'Experience', path: '#experience' },
  { name: 'Projects', path: '#projects' },
  { name: 'Contact', path: '#contact' },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    title: 'AI Automation Engineer',
    company: 'upwork',
    date: 'June 2025 - Present',
    description: [
      'Developed AI automation solutions to optimize business processes, significantly saving time and costs.',
      'Utilized platforms like n8n and Apify for effective web scraping and data management.',
      'Collaborated with cross-functional teams to identify automation opportunities and implement innovative solutions.'
    ]
  },
  {
    title: 'Business Data Analyst',
    company: 'HNG Tech',
    date: 'February 2025 - April 2025',
    description: [
      'Implemented web scraping techniques to gather and analyze customer reviews of over 3 million rows.',
      'Conducted sentiment analysis with VADER and TextBlob, identifying themes in customer feedback to refine product offerings.',
      'Configured Large Language Models using prompt engineering to extract insights from unstructured data.',
      'Performed SWOT and competitive analyses, delivering data-driven recommendations that improved market positioning by 15%.'
    ]
  },
  {
    title: 'Business Data Analyst',
    company: 'LearnwithWIDA',
    date: 'February 2025 - March 2025',
    description: [
      'Conducted data engineering and financial analysis to support business decision-making.',
      'Collected, cleaned, and analyzed datasets to optimize business processes and enhance operational efficiency.',
      'Proposed data-driven strategies that significantly improved customer satisfaction scores.'
    ]
  },
  {
    title: 'Business Analyst',
    company: 'Cognifyz Technologies',
    date: 'January 2025 - February 2025',
    description: [
      'Led the design and implementation of business analysis frameworks, enhancing data reporting processes by 30%.'
    ]
  }
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/toluwanimi-leigh', icon: 'linkedin' },
  { name: 'Email', url: 'mailto:issacleigh19@gmail.com', icon: 'email' },
  { name: 'Cal.com', url: 'https://cal.com/issac-leigh/30min', icon: 'calendar' }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: 'AI-Driven Proposal Generator',
    description: 'An AI-driven proposal generator that uses JotForm triggers, Google Drive, and OpenAI to automate personalized sales pitches.',
    tags: ['Jotform', 'n8n', 'OpenAI API', 'Google Docs'],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_khtn7qkhtn7qkhtn_msop1u.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_khtn7qkhtn7qkhtn_msop1u.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_120717_nr1npq.jpg'
    ],

    industry: 'Sales',
    problem: 'Creating personalized sales proposals was time-consuming and inconsistent. Each proposal required manual writing, formatting, and coordination between templates and client data.',
    solution: 'I built an AI-driven proposal generator that uses JotForm triggers, Google Drive for template management, and OpenAI to transcribe sales calls and create dynamic content. Through n8n, the system automates data retrieval, document updates, and PDF delivery.',
    outcome: 'Proposal creation time dropped from hours to minutes, with personalized, well-formatted proposals sent automatically.',
    publishedDate: 'Nov 2, 2025',
  },
  {
    title: 'Automated Invoice Processing',
    description: 'Developed a Python script using OCR to extract data from PDF invoices and an n8n workflow to validate and input the data into an accounting system.',
    tags: ['Python', 'n8n', 'OCR', 'Tekegram Bot'],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_5j4d5s5j4d5s5j4d_h44l8r.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_5j4d5s5j4d5s5j4d_h44l8r.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_104839_wksspg.jpg'
    ],
    industry: 'Finance',
    problem: 'The finance team spent over 20 hours per week manually entering data from PDF invoices into the accounting software, leading to errors and delays.',
    solution: 'I created a workflow where incoming invoices are automatically read by an OCR tool. A Python script then validates the extracted data, which n8n uses to create new entries in the accounting system via its API.',
    outcome: 'Reduced manual data entry by 95%, eliminated human error, and accelerated payment cycles.',
    publishedDate: 'Oct 15, 2025',
  },
  {
    title: 'Agentic RAG System',
    description: 'An advanced Agentic RAG system that switches between vector-based lookups for unstructured documents and SQL analysis for structured datasets.',
    tags: ['n8n', 'PostgreSQL', 'Supabase'],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_be6fefbe6fefbe6f_b3a695.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_be6fefbe6fefbe6f_b3a695.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_113116_lp5mqd.jpg'
    ],
    industry: 'Data Analytics',
    problem: 'Their RAG system could retrieve text but couldn’t handle structured data, leading to incomplete and unreliable insights.',
    solution: 'I built an advanced Agentic RAG system that switches between vector-based lookups for unstructured documents and SQL analysis for structured datasets. It includes file extraction, intelligent data chunking, and embeddings for context retrieval. The system also ensures accurate source citation.',
    outcome: 'The client now gets precise, verifiable answers from both documents and databases.',
    publishedDate: 'Sep 5, 2025',
  },
  {
    title: 'Voice AI Receptionist',
    description: 'Developed a voice AI receptionist that uses Twilio for call handling, OpenAI for natural language understanding, and n8n for workflow automation to manage appointment scheduling and inquiries.',
    tags: ['Twilio', 'n8n', 'OpenAI API', 'Google Calendar'],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_ajmuxbajmuxbajmu_xii2cv.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_ajmuxbajmuxbajmu_xii2cv.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_091945_bsu12p.jpg'
    ],
    industry: 'Retail',
    problem: 'Client struggled to handle incoming calls, schedule appointments, and manage follow-ups efficiently. Missed calls often mean missed clients',
    solution: 'I built a Voice AI Receptionist using Vapi, fully integrated with n8n. It uses Twilio for real-time call handling and number management, automatically creates invoices in Go High Level, and schedules appointments without human intervention.',
    outcome: 'Client can now handle calls 24/7, automatically bill clients, and book appointments seamlessly',
    publishedDate: 'Aug 21, 2025',
  },
  {
    title: 'Automated Customer Support Triage',
    description: 'Implemented an automation solution to categorize incoming customer support tickets and route them to the appropriate department.',
    tags: ['n8n', 'Zendesk API', 'Natural Language Processing'],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_rb2qjlrb2qjlrb2q_rrq30o.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_rb2qjlrb2qjlrb2q_rrq30o.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546277/GraxgSRWkAAa2Ql_zw4q3u.jpg',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546278/Graym1xXMAAk25t_jzyv6m.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546270/GrazD3vW0AAxt9i_ji8d4x.jpg',
    ],
    industry: 'Customer Service',
    problem: 'Customer support agents spent significant time manually sorting and assigning tickets, leading to slower response times and increased operational costs.',
    solution: 'Developed an n8n workflow that integrates with Zendesk. It uses NLP to analyze ticket content, automatically assigns a category and priority, and routes the ticket to the correct support team.',
    outcome: 'Reduced ticket triage time by 70% and improved customer satisfaction due to faster and more accurate routing.',
    publishedDate: 'Jul 10, 2025',
  },
  {
    title: 'Speed to Lead System',
    description: 'Created an automated lead system that captures new inquiries and assigns them to available sales agents within one minute',
    tags: ['Airtable', 'Slack', 'Gmail', 'n8n'],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_joyrqfjoyrqfjoyr_jmqjlp.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_joyrqfjoyrqfjoyr_jmqjlp.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546272/GtB02VOW0AAe2tC_d3ouxp.jpg',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546273/GtB07ptXYAAYIiW_nzuqok.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546271/GtB1O5WWYAA7njk_mvfwbh.png',
    ],
    industry: 'Marketing',
    problem: 'Lisa’s sales team was losing leads because responses often took 10–20 minutes. By then, prospects had gone cold or chosen competitors',
    solution: 'I built a Speed-to-Lead automation that captures new inquiries and assigns them to available sales agents within one minute. Agents are instantly notified via Slack or SMS, ensuring every lead gets a fast response.',
    outcome: 'Response time dropped from 20 minutes to under 60 seconds, boosting conversions and helping Lisa’s team consistently engage leads before competitors',
    publishedDate: 'Jun 1, 2025',
  },
  {
    title: 'HR Onboarding Workflow Automation',
    description: 'Automated the entire HR onboarding process, from document signing to software provisioning, ensuring a smooth experience for new hires.',
    tags: ['n8n', 'DocuSign API', "ClickUp", "Slack", "Google Docs"],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_hy177dhy177dhy17_pxzfqh.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_hy177dhy177dhy17_pxzfqh.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541671/Screenshot_2025-11-02_074712_cz8kls.jpg',
    ],
    industry: 'Human Resources',
    problem: 'The manual HR onboarding process was prone to delays and inconsistencies, resulting in a poor first impression for new employees and increased administrative burden.',
    solution: 'Implemented an n8n workflow that automates document signing via DocuSign, creates accounts in various systems (e.g., Google Workspace, Slack), and assigns initial training modules. Notifications are sent to relevant departments at each stage.',
    outcome: 'Reduced onboarding time by 50%, improved new hire satisfaction, and freed up HR staff to focus on strategic initiatives.',
    publishedDate: 'May 15, 2025',
  },
  {
    title: 'Recruitment Workflow Automation',
    description: 'Developed a workflow for a recruitment agency to automates the recruitment process, from candidate sourcing to interview scheduling and feedback collection.',
    tags: ['n8n', 'Slack', 'Gmail'],
    thumbnail: 'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_1hh8pj1hh8pj1hh8_ftvpau.png',
    detailImage: [
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_1hh8pj1hh8pj1hh8_ftvpau.png',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546275/Gq8DsdXWsAAyEm5_waihls.jpg',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546275/Gq8DqyGW8AEQLNN_dpkn5r.jpg',
      'https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546274/Gq8Do-xW8AAEdrZ_vznjaj.jpg',
    ],
    industry: 'IT & Software',
    solution: 'I designed an n8n workflow that automates initial resume screening using predefined criteria, interview scheduling via Gmail integration, and feedback collection through Slack notifications to hiring managers.',
    problem: 'The recruitment agency faced challenges in managing candidate data, scheduling interviews, and collecting feedback efficiently, leading to delays and missed opportunities.',
    outcome: 'The recruitment agency reduced their time-to-hire by 30% and improved candidate experience through timely communications and efficient scheduling.',
    publishedDate: 'Apr 20, 2025',
  },
];
