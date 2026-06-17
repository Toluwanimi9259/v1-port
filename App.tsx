import React, { useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import { AnimatePresence } from 'motion/react';
import { Project } from './types';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import ExperiencePage from './components/ExperiencePage';
import ProjectsPage from './components/ProjectsPage';
import ContactPage from './components/ContactPage';
import ProjectDetailModal from './components/ProjectDetailModal';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    // Prevent body scroll when the modal is open
    document.body.style.overflow = selectedProject ? 'hidden' : 'auto';
  }, [selectedProject]);

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      <div className="min-h-screen bg-gray-900 font-sans relative">
      <div className="absolute inset-0 h-full w-full bg-transparent bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="relative z-10">
        <Navbar />
        <main className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16">
          <div id="home">
            <HomePage />
          </div>
          <div id="about">
            <AboutPage />
          </div>
          <div id="experience">
            <ExperiencePage />
          </div>
          <div id="projects">
            <ProjectsPage onProjectSelect={setSelectedProject} />
          </div>
          <div id="contact">
            <ContactPage />
          </div>
        </main>
      </div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
      </div>
    </ReactLenis>
  );
};

export default App;
