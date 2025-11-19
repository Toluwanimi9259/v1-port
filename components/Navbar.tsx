import React from 'react';
import { Page } from '../types';
import { NAV_LINKS } from '../constants';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-sm">
      <nav className="container mx-auto flex items-center justify-between p-4 text-neutral-300">
        <div className="text-xl font-bold tracking-wider text-accent-beige">
          <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(Page.Home); }}>
            A. DOE
          </a>
        </div>
        <div className="flex-1 flex justify-center">
          <ul className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); setCurrentPage(link.page); }}
                  className={`text-sm font-medium transition-colors duration-300 relative ${
                    currentPage === link.page
                      ? 'text-accent-beige'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  {currentPage === link.page && (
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
