import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import SocialIcons from './SocialIcons';

const HomePage: React.FC = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-[calc(100vh-8rem)]">
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
          Isaac Leigh
        </h1>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-cyan-400 mt-2">
          AI Engineer
        </h2>
        <p className="mt-6 text-lg sm:text-xl text-neutral-400 max-w-xl mx-auto md:mx-0">
          I specialize in developing and implementing AI-driven solutions to streamline business processes, identify opportunities for automation, and drive operational efficiency.
        </p>
        <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
          <a
            href="mailto:issacleigh19@gmail.com"
            className="bg-cyan-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-600 transition-colors duration-300"
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            className="bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-600 transition-colors duration-300"
          >
            View Projects
          </a>
          <a
            href="https://cal.com/issac-leigh/30min" // Placeholder
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-600 transition-colors duration-300 flex items-center"
          >
            <SocialIcons icon="resume" className="w-5 h-5 mr-2" />
            Book A Meeting
          </a>
        </div>
        <div className="mt-8 flex justify-center md:justify-start space-x-6">
          {SOCIAL_LINKS.map(link => (
            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors duration-300">
              <SocialIcons icon={link.icon} className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>
      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img 
          src="https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763675478/IMG_20251025_155001_j3xlym.jpg" 
          alt="Toluwanimi Leigh"
          className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-8 border-gray-800 shadow-2xl"
        />
      </div>
    </section>
  );
};

export default HomePage;
