import React from 'react';
import { EXPERIENCE_DATA } from '../constants';

const ExperiencePage: React.FC = () => {
  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">
          Professional Experience
        </h2>
        <div className="relative">
          <div className="absolute left-9 top-0 h-full w-0.5 bg-gray-700"></div>
          {EXPERIENCE_DATA.map((experience, index) => (
            <div key={index} className="mb-8 pl-16 relative">
              <div className="absolute left-9 top-1 w-4 h-4 bg-cyan-500 rounded-full border-4 border-gray-900"></div>
              <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg border border-gray-700/50">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-white">{experience.title}</h3>
                    <p className="text-cyan-400 font-semibold">{experience.company}</p>
                  </div>
                  <p className="text-neutral-400 text-sm">{experience.date}</p>
                </div>
                <ul className="mt-4 list-disc list-inside text-neutral-300 space-y-2">
                  {experience.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencePage;
