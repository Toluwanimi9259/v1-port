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
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="text-neutral-300 space-y-4">
            <p>
              Many business owners have heard of AI automation and how it's helping businesses significantly save time, reduce operational costs and increase revenue, and they've rushed to implement workflows that don't fit into their business, which messes up their processes, wastes time and money, and then gets dumped after two weeks because of little to no ROI.
            </p>
            <p>
              That's where I come in. I spend some time with you to get a comprehensive overview of your business and its operations, identify the time and money drains, and then implement a system for that specific boring, time-consuming, or money-draining part of your business.
            </p>
            <p>
              I have developed and implemented AI-driven solutions in many businesses to streamline business processes. By collaborating with cross-functional teams, I've helped identify opportunities for automation, enabling operational efficiency and significant cost savings.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Key Expertise</h3>
            <ul className="space-y-3">
              {skills.map(skill => (
                <li key={skill} className="flex items-center">
                  <span className="text-cyan-400 mr-3">{'>'}</span>
                  <span className="text-neutral-300">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
