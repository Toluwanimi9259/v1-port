import React from 'react';
import { motion } from 'motion/react';
import { SOCIAL_LINKS } from '../constants';
import SocialIcons from './SocialIcons';

const HomePage: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.85, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15, delay: 0.4 },
    },
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-[calc(100vh-8rem)] py-12 md:py-0">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="md:w-1/2 text-center md:text-left z-10"
      >
        <motion.h1 
          variants={itemVariants}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white"
        >
          Isaac Leigh
        </motion.h1>
        <motion.h2 
          variants={itemVariants}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-cyan-400 mt-2"
        >
          AI Engineer
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="mt-6 text-lg sm:text-xl text-neutral-400 max-w-xl mx-auto md:mx-0 leading-relaxed"
        >
          I specialize in developing and implementing AI-driven solutions to streamline business processes, identify opportunities for automation, and drive operational efficiency.
        </motion.p>
        <motion.div 
          variants={itemVariants}
          className="mt-8 flex flex-wrap justify-center md:justify-start gap-4"
        >
          <motion.a
            href="mailto:issacleigh19@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-cyan-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-600 transition-colors duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]"
          >
            Get In Touch
          </motion.a>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-600 transition-colors duration-300 border border-gray-600/30"
          >
            View Projects
          </motion.a>
          <motion.a
            href="https://cal.com/issac-leigh/30min" // Placeholder
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-600 transition-colors duration-300 border border-gray-600/30 flex items-center"
          >
            <SocialIcons icon="resume" className="w-5 h-5 mr-2" />
            Book A Meeting
          </motion.a>
        </motion.div>
        <motion.div 
          variants={itemVariants}
          className="mt-8 flex justify-center md:justify-start space-x-6"
        >
          {SOCIAL_LINKS.map(link => (
            <motion.a 
              key={link.name} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              whileHover={{ scale: 1.25, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className="text-neutral-400 hover:text-cyan-400 transition-colors duration-300"
            >
              <SocialIcons icon={link.icon} className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0 relative">
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          {/* Decorative glowing backdrops */}
          <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-2xl -z-10 animate-pulse duration-3000"></div>
          
          <motion.img 
            src="https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763675478/IMG_20251025_155001_j3xlym.jpg" 
            alt="Toluwanimi Leigh"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-8 border-gray-800 shadow-2xl relative z-10"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HomePage;
