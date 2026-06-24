const projectsList = [
  //   {
  //     title: "AI-Driven Proposal Generator",
  //     description: "An AI proposal generator using JotForm triggers, Google Drive, and OpenAI to automate personalized sales pitches.",
  //     tags: ["Jotform", "n8n", "OpenAI API", "Google Docs"],
  //     thumbnail: "/proposal_generator_diagram.png",
  //     detailImage: [
  //       "/proposal_generator_diagram.png",
  //       "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_120717_nr1npq.jpg"
  //     ],
  //     industry: "Sales Automation",
  //     problem: "Creating personalized sales proposals was time-consuming and inconsistent. Each proposal required manual writing, formatting, and coordination between templates and client data.",
  //     solution: "I built an AI-driven proposal generator that uses JotForm triggers, Google Drive for template management, and OpenAI to transcribe sales calls and create dynamic content. Through n8n, the system automates data retrieval, document updates, and PDF delivery.",
  //     outcome: "Proposal creation time dropped from hours to minutes, with personalized, well-formatted proposals sent automatically.",
  //     publishedDate: "Nov 2, 2025",
  //     color: "cyan",
  //     rotation: "md:rotate-[-4deg] rotate-0"
  //   },
  {
    title: "AI Interviewer Agent",
    description: "A real-time voice AI application that conducts interactive job interviews.",
    tags: ["Python", "Livekit", "OpenAI API", "React"],
    thumbnail: "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1782308714/Screenshot_2026-05-24_115619_cyd31v.jpg",
    detailImage: [
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1782308710/Screenshot_2026-05-23_225823_oerw4i.jpg",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1782308714/Screenshot_2026-05-24_115619_cyd31v.jpg"

    ],
    industry: "HR Automation",
    problem: "The client needed a way to screen candidates quickly and efficiently. Traditional methods were time-consuming and inconsistent.",
    solution: "I built an AI interviewer agent that uses Python, Livekit, OpenAI API, and React to conduct interactive job interviews. The agent is able to extract data from the interview and create a summary of the candidate's responses.",
    outcome: "The client can now screen candidates quickly and efficiently, with personalized, well-formatted responses.",
    publishedDate: "May 2, 2026",
    color: "cyan",
    rotation: "md:rotate-[-4deg] rotate-0"
  },
  {
    title: "Automated Invoice Processing",
    description: "OCR-driven Python scripts and n8n pipelines to extract and validate PDF invoice details, pushing data automatically into accounting tools.",
    tags: ["Python", "n8n", "OCR", "Telegram Bot"],
    thumbnail: "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_5j4d5s5j4d5s5j4d_h44l8r.png",
    detailImage: [
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_5j4d5s5j4d5s5j4d_h44l8r.png",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_104839_wksspg.jpg"
    ],
    industry: "Finance Automation",
    problem: "The finance team spent over 20 hours per week manually entering data from PDF invoices into the accounting software, leading to errors and delays.",
    solution: "I created a workflow where incoming invoices are automatically read by an OCR tool. A Python script then validates the extracted data, which n8n uses to create new entries in the accounting system via its API.",
    outcome: "Reduced manual data entry by 95%, eliminated human error, and accelerated payment cycles.",
    publishedDate: "Oct 15, 2025",
    color: "purple",
    rotation: "md:rotate-[4deg] rotate-0"
  },
  {
    title: "Agentic RAG System",
    description: "An advanced RAG framework that routes queries dynamically between vector-based doc search and SQL database analysis.",
    tags: ["n8n", "PostgreSQL", "Supabase", "LLMs"],
    thumbnail: "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_be6fefbe6fefbe6f_b3a695.png",
    detailImage: [
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_be6fefbe6fefbe6f_b3a695.png",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_113116_lp5mqd.jpg"
    ],
    industry: "Data Analytics",
    problem: "Their RAG system could retrieve text but couldn't handle structured data, leading to incomplete and unreliable insights.",
    solution: "I built an advanced Agentic RAG system that switches between vector-based lookups for unstructured documents and SQL analysis for structured datasets. It includes file extraction, intelligent data chunking, and embeddings for context retrieval. The system also ensures accurate source citation.",
    outcome: "The client now gets precise, verifiable answers from both documents and databases.",
    publishedDate: "Sep 5, 2025",
    color: "blue",
    rotation: "md:rotate-[-6deg] rotate-0"
  },
  {
    title: "Voice AI Receptionist",
    description: "Built a voice AI agent using Vapi and Twilio, automatically scheduling bookings in Google Calendar and billing via HighLevel.",
    tags: ["Twilio", "n8n", "OpenAI API", "Vapi"],
    thumbnail: "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_ajmuxbajmuxbajmu_xii2cv.png",
    detailImage: [
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541442/Gemini_Generated_Image_ajmuxbajmuxbajmu_xii2cv.png",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541628/Screenshot_2025-11-02_091945_bsu12p.jpg"
    ],
    industry: "Customer Service",
    problem: "Client struggled to handle incoming calls, schedule appointments, and manage follow-ups efficiently. Missed calls meant missed clients.",
    solution: "I built a Voice AI Receptionist using Vapi, fully integrated with n8n. It uses Twilio for real-time call handling and number management, automatically creates invoices in Go High Level, and schedules appointments without human intervention.",
    outcome: "Client can now handle calls 24/7, automatically bill clients, and book appointments seamlessly.",
    publishedDate: "Aug 21, 2025",
    color: "orange",
    rotation: "md:rotate-[4deg] rotate-0"
  },
  {
    title: "Speed to Lead System",
    description: "Captures fresh marketing leads and instantly routes/notifies sales agents on Slack within 60 seconds of form submission.",
    tags: ["Airtable", "Slack", "Gmail", "n8n"],
    thumbnail: "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_joyrqfjoyrqfjoyr_jmqjlp.png",
    detailImage: [
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_joyrqfjoyrqfjoyr_jmqjlp.png",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546272/GtB02VOW0AAe2tC_d3ouxp.jpg",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546273/GtB07ptXYAAYIiW_nzuqok.png",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763546271/GtB1O5WWYAA7njk_mvfwbh.png"
    ],
    industry: "Marketing Tech",
    problem: "Sales team was losing leads because responses took 10–20 minutes, allowing prospects to run cold or go to competitors.",
    solution: "I built a Speed-to-Lead automation that captures new inquiries and assigns them to available sales agents within one minute. Agents are instantly notified via Slack or SMS, ensuring every lead gets a fast response.",
    outcome: "Response time dropped from 20 minutes to under 60 seconds, boosting conversions and booking meetings instantly.",
    publishedDate: "Jun 1, 2025",
    color: "pink",
    rotation: "md:rotate-[-4deg] rotate-0"
  },
  {
    title: "HR Onboarding Pipeline",
    description: "Automates candidate contract execution via DocuSign, provisioning Slack, Google Docs, and training tasks.",
    tags: ["n8n", "DocuSign API", "ClickUp", "Slack"],
    thumbnail: "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_hy177dhy177dhy17_pxzfqh.png",
    detailImage: [
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541443/Gemini_Generated_Image_hy177dhy177dhy17_pxzfqh.png",
      "https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763541671/Screenshot_2025-11-02_074712_cz8kls.jpg"
    ],
    industry: "HR Operations",
    problem: "The manual HR onboarding process was prone to delays and inconsistencies, resulting in a poor first impression and high admin workload.",
    solution: "Implemented an n8n workflow that automates document signing via DocuSign, creates accounts in Google Workspace and Slack, and assigns training tasks. Notifications are sent to relevant departments automatically.",
    outcome: "Reduced onboarding setup time by 50%, improved new hire satisfaction, and freed up HR staff completely.",
    publishedDate: "May 15, 2025",
    color: "violet",
    rotation: "md:rotate-[6deg] rotate-0"
  }
];

const nutrientLists = [
  { label: "n8n Automations", amount: "100k+ tasks/mo" },
  { label: "Data Extraction", amount: "99.9% accuracy" },
  { label: "Web Scraping", amount: "3M+ rows" },
  { label: "Manual Effort Saved", amount: "95% reduction" },
  { label: "Response Latency", amount: "under 60s" }
];

const cards = [
  {
    src: "/videos/pin-video.mp4",
    rotation: "rotate-z-[-8deg]",
    type: "experience",
    title: "AI Automation Engineer",
    subtitle: "Upwork (Contract)",
    date: "June 2025 - Present",
    bullets: [
      "Developed custom AI automation pipelines saving clients 100+ hours monthly.",
      "Engineered web scraping agents utilizing Apify and n8n platforms.",
      "Integrated OpenAI & Gemini APIs for intelligent unstructured data extraction."
    ],
    translation: "translate-y-[-5%]"
  },
  {
    src: "/videos/pin-video.mp4",
    rotation: "rotate-z-[4deg]",
    type: "experience",
    title: "Business Data Analyst",
    subtitle: "HNG Tech",
    date: "Feb 2025 - Apr 2025",
    bullets: [
      "Scraped customer feedback datasets of over 3 million rows.",
      "Conducted sentiment models using NLP (VADER, TextBlob).",
      "Delivered SWOT insights increasing market positioning by 15%."
    ]
  },
  {
    src: "/videos/pin-video.mp4",
    rotation: "rotate-z-[-4deg]",
    type: "experience",
    title: "Business Data Analyst",
    subtitle: "LearnwithWIDA",
    date: "Feb 2025 - Mar 2025",
    bullets: [
      "Designed data ingestion processes boosting operations efficiency.",
      "Produced clean analytics reports using SQL and PowerBI dashboards.",
      "Informed strategies that increased customer satisfaction scores by 20%."
    ],
    translation: "translate-y-[-5%]"
  },
  {
    src: "/videos/pin-video.mp4",
    rotation: "rotate-z-[4deg]",
    type: "experience",
    title: "Business Analyst Intern",
    subtitle: "Cognifyz Technologies",
    date: "Jan 2025 - Feb 2025",
    bullets: [
      "Co-designed automated reporting templates for financial data.",
      "Optimized internal data reporting cycles by 30% via clean pipelines."
    ],
    translation: "translate-y-[5%]"
  },
  {
    src: "/videos/pin-video.mp4",
    rotation: "rotate-z-[-8deg]",
    type: "testimonial",
    title: "Stellar Automation Work",
    subtitle: "Lisa M., Marketing Director",
    date: "Speed to Lead Client",
    bullets: [
      "\"Isaac transformed our sales response time from 20 minutes to under 60 seconds. Our conversion rates shot up immediately! Outstanding execution!\""
    ]
  },
  {
    src: "/videos/pin-video.mp4",
    rotation: "rotate-z-[4deg]",
    type: "testimonial",
    title: "Exceptional AI Integrations",
    subtitle: "David K., Operations Lead",
    date: "Proposal Generator Client",
    bullets: [
      "\"The proposal generator Isaac built saved our sales team countless hours of manual writing. The AI fits our brand tone perfectly. Absolute game changer!\""
    ],
    translation: "translate-y-[5%]"
  },
  {
    src: "/videos/pin-video.mp4",
    rotation: "rotate-z-[-3deg]",
    type: "testimonial",
    title: "Incredible Time Saver",
    subtitle: "Sarah J., Finance Manager",
    date: "Invoice OCR Client",
    bullets: [
      "\"We went from spending days manually typing invoices to a fully automated pipeline that handles everything. Zero errors. Highly recommended!\""
    ],
    translation: "translate-y-[10%]"
  }
];

const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/toluwanimi-leigh", icon: "linkedin" },
  { name: "Email", url: "mailto:issacleigh19@gmail.com", icon: "email" },
  { name: "GitHub", url: "https://github.com/techafreshh", icon: "github" },
  { name: "X", url: "https://x.com/_techafreshh", icon: "x" },
  { name: "YouTube", url: "https://www.youtube.com/@techafresh", icon: "youtube" }
];

export { projectsList as flavorlists, nutrientLists, cards, socialLinks };
