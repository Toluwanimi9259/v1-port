import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Force contact to be active if scrolled to the absolute bottom of the page
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      const sections = NAV_LINKS.map(link => document.getElementById(link.path.substring(1)));
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        if (section && scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-gray-900/60 border-b border-gray-800/20 backdrop-blur-md"
    >
      <nav className="container mx-auto flex items-center justify-between p-4 text-neutral-300">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold tracking-wider text-accent-beige cursor-pointer"
        >
          <a href="#home">
            T. LEIGH
          </a>
        </motion.div>
        <div className="flex-1 flex justify-center">
          <ul className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <li key={link.name} className="relative py-1">
                <a
                  href={link.path}
                  className={`text-sm font-medium transition-colors duration-300 relative ${
                    activeSection === link.path.substring(1)
                      ? 'text-accent-beige'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  {activeSection === link.path.substring(1) && (
                    <motion.span 
                      layoutId="navbar-active"
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent-beige"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </motion.header>
  );
};

export default Navbar;
