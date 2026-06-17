import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../constants';

const ExperiencePage: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute left-1/4 top-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center"
        >
          Professional Experience
          <span className="block w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full"></span>
        </motion.h2>
        
        <div className="relative">
          {/* Timeline background track line */}
          <div className="absolute left-9 top-0 h-full w-0.5 bg-gray-800">
            {/* Animated growing progress line */}
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="w-full bg-cyan-500 origin-top"
            />
          </div>
          
          {EXPERIENCE_DATA.map((experience, index) => (
            <div key={index} className="mb-12 pl-16 relative">
              {/* Timeline Node dot */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: 'spring', stiffness: 200, damping: 10, delay: index * 0.1 + 0.2 }}
                className="absolute left-8 top-1.5 w-4.5 h-4.5 bg-cyan-500 rounded-full border-4 border-black z-10 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
              />
              
              {/* Content card */}
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: 'spring', stiffness: 60, damping: 15, delay: index * 0.1 }}
                className="bg-gray-800/40 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-gray-700/30 hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.05)] transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-white transition-colors duration-300 hover:text-cyan-400 cursor-pointer">{experience.title}</h3>
                    <p className="text-cyan-400 font-semibold mt-1">{experience.company}</p>
                  </div>
                  <p className="text-neutral-400 text-sm font-mono sm:mt-1">{experience.date}</p>
                </div>
                <ul className="mt-4 list-disc list-inside text-neutral-300 space-y-2 leading-relaxed">
                  {experience.description.map((desc, i) => (
                    <li key={i} className="marker:text-cyan-400">{desc}</li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencePage;
