import React from 'react';
import { motion } from 'motion/react';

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
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { x: 30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute left-0 bottom-1/4 w-72 h-72 bg-accent-beige/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center relative"
        >
          About Me
          <span className="block w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full"></span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 50 }}
            className="text-neutral-300 space-y-6 leading-relaxed text-base sm:text-lg"
          >
            <p>
              Many business owners have heard of AI automation and how it's helping businesses significantly save time, reduce operational costs and increase revenue, and they've rushed to implement workflows that don't fit into their business, which messes up their processes, wastes time and money, and then gets dumped after two weeks because of little to no ROI.
            </p>
            <p>
              That's where I come in. I spend some time with you to get a comprehensive overview of your business and its operations, identify the time and money drains, and then implement a system for that specific boring, time-consuming, or money-draining part of your business.
            </p>
            <p>
              I have developed and implemented AI-driven solutions in many businesses to streamline business processes. By collaborating with cross-functional teams, I've helped identify opportunities for automation, enabling operational efficiency and significant cost savings.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 50 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-1.5 h-6 bg-cyan-500 rounded-full mr-3 block"></span>
              Key Expertise
            </h3>
            <motion.ul 
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-4"
            >
              {skills.map(skill => (
                <motion.li 
                  key={skill} 
                  variants={itemVariants}
                  whileHover={{ x: 5, color: '#22d3ee' }}
                  className="flex items-center group cursor-pointer transition-colors duration-200"
                >
                  <span className="text-cyan-400 mr-3 font-mono font-bold group-hover:text-cyan-300">{'>'}</span>
                  <span className="text-neutral-300 group-hover:text-white transition-colors duration-200">{skill}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
