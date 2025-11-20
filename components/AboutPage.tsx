import React from 'react';

const skills = [
  'Business Process Improvement',
  'Project Management',
  'n8n',
  'AI Automation',
  'Web Scraping',
  'Data Management',
  'Sentiment Analysis',
  'Prompt Engineering',
  'SQL',
  'Power BI'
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
              alt="Toluwanimi Leigh"
              className="rounded-full w-48 h-48 md:w-64 md:h-64 object-cover border-4 border-cyan-500/50 shadow-lg"
            />
          </div>
          <div className="md:col-span-2 text-neutral-300">
            <p className="mb-4">
              Many business owners have heard of AI automation and how it's helping businesses significantly save time, reduce operational costs and increase revenue, and they've rushed to implement workflows that don't fit into their business, which messes up their processes, wastes time and money, and then gets dumped after two weeks because of little to no ROI.
            </p>
            <p className="mb-4">
              That's where I come in. I spend some time with you to get a comprehensive overview of your business and its operations, identify the time and money drains, and then implement a system for that specific boring, time-consuming, or money-draining part of your business.
            </p>
            <p>
              I have developed and implemented AI-driven solutions in many businesses to streamline business processes. By collaborating with cross-functional teams, I've helped identify opportunities for automation, enabling operational efficiency and significant cost savings.
            </p>
          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">What You Get</h3>
          <ul className="list-disc list-inside text-neutral-300 max-w-2xl mx-auto space-y-2">
            <li>Save hours of repetitive manual work</li>
            <li>Reduce operational costs</li>
            <li>Eliminate human error</li>
            <li>Improve turnaround time and scalability</li>
          </ul>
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
