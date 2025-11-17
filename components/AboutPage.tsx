import React from 'react';

const skills = [
  'n8n Workflow Design',
  'Python for Automation (Pandas, Requests)',
  'API Integration (REST, GraphQL)',
  'Database Management (SQL, NoSQL)',
  'CRM & ERP Systems',
  'Process Analysis & Optimization',
  'Web Scraping (Beautiful Soup, Scrapy)',
  'Cloud Platforms (AWS, GCP)'
];

const AboutPage: React.FC = () => {
  return (
    <section className="py-12 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">
          About Me
        </h2>
        <div className="grid md:grid-cols-3 gap-10 items-center">
          <div className="md:col-span-1 flex justify-center">
            <img 
              src="https://picsum.photos/seed/bpa-specialist/300/300" 
              alt="Alex Doe"
              className="rounded-full w-48 h-48 md:w-64 md:h-64 object-cover border-4 border-cyan-500/50 shadow-lg"
            />
          </div>
          <div className="md:col-span-2 text-neutral-300">
            <p className="mb-4">
              Hello! I'm Alex, a passionate problem-solver with a knack for untangling complex business processes. My expertise lies in identifying bottlenecks and inefficiencies, then architecting and implementing robust automated solutions. 
            </p>
            <p className="mb-4">
              With a strong background in both low-code platforms like n8n and general-purpose programming with Python, I can build scalable, maintainable, and highly customized workflows that connect disparate systems and empower teams to focus on what truly matters.
            </p>
            <p>
              Whether it's integrating APIs, automating data pipelines, or streamlining customer onboarding, I am dedicated to creating systems that are not just efficient, but elegant.
            </p>
          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">Core Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map(skill => (
              <span key={skill} className="bg-gray-800 text-cyan-300 text-sm font-medium px-4 py-2 rounded-full border border-gray-700">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
