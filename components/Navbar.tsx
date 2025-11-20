import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(link => document.getElementById(link.path.substring(1)));
      const scrollPosition = window.scrollY + 100;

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
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-sm">
      <nav className="container mx-auto flex items-center justify-between p-4 text-neutral-300">
        <div className="text-xl font-bold tracking-wider text-accent-beige">
          <a href="#home">
            T. LEIGH
          </a>
        </div>
        <div className="flex-1 flex justify-center">
          <ul className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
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
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent-beige"></span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
