import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

const DetailSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-2">{title}</h3>
    <div className="text-neutral-200 leading-relaxed">{children}</div>
  </div>
);

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (project) {
      setCurrentImageIndex(0);
    }
  }, [project]);

  if (!project) return null;

  const hasMultipleImages = project.detailImage.length > 1;

  const handleNextImage = () => {
    if (currentImageIndex < project.detailImage.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="relative bg-gray-900 border border-gray-800 rounded-xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col z-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
      >
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-800 flex-shrink-0 bg-gray-900/50">
          <h2 id="project-title" className="text-xl font-bold text-white">{project.title}</h2>
          <motion.button 
            onClick={onClose} 
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-white bg-gray-800/80 hover:bg-gray-700/80 rounded-full p-2 transition-colors duration-200"
            aria-label="Close project details"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </motion.button>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Left Column: Details */}
          <div className="w-full lg:w-1/3 p-6 md:p-8 text-sm overflow-y-auto bg-gray-900/40">
            <DetailSection title="Project description">
              <p className="font-semibold text-neutral-300">Industry: <span className="font-normal text-neutral-400">{project.industry}</span></p>
              <p className="mt-4 font-semibold text-neutral-300">Problem:</p>
              <p className="text-neutral-400">{project.problem}</p>
              <p className="mt-4 font-semibold text-neutral-300">Solution:</p>
              <p className="text-neutral-400">{project.solution}</p>
              <p className="mt-4 font-semibold text-neutral-300">Outcome:</p>
              <p className="text-neutral-400">{project.outcome}</p>
            </DetailSection>
            
            <DetailSection title="Skills and deliverables">
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="bg-gray-800 text-accent-beige border border-gray-700 text-xs font-medium px-3 py-1.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </DetailSection>

            <div className="border-t border-gray-800 mt-6 pt-4 text-xs text-neutral-500">
              <p>Published on {project.publishedDate}</p>
              <a href="#" className="mt-2 text-red-400 hover:underline">Report an issue</a>
            </div>
          </div>

          {/* Right Column: Image Slideshow */}
          <div className="w-full lg:w-2/3 bg-gray-950 flex flex-col items-center justify-center p-6 md:p-8 overflow-hidden relative min-h-[350px]">
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  src={project.detailImage[currentImageIndex]} 
                  alt={`${project.title} diagram ${currentImageIndex + 1}`} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="max-w-full max-h-[65vh] w-auto h-auto object-contain rounded-md shadow-lg"
                />
              </AnimatePresence>
            </div>
            
            {hasMultipleImages && (
              <>
                {/* Slideshow Controls */}
                <div className="absolute top-1/2 left-4 right-4 flex justify-between transform -translate-y-1/2 pointer-events-none">
                  <motion.button 
                    onClick={handlePrevImage}
                    disabled={currentImageIndex === 0}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-black/50 text-white rounded-full p-2 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/70 transition-colors pointer-events-auto shadow-md"
                    aria-label="Previous image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                  </motion.button>
                  <motion.button 
                    onClick={handleNextImage}
                    disabled={currentImageIndex === project.detailImage.length - 1}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-black/50 text-white rounded-full p-2 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/70 transition-colors pointer-events-auto shadow-md"
                    aria-label="Next image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </motion.button>
                </div>

                {/* Slideshow Indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2.5 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {project.detailImage.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentImageIndex === index ? 'bg-cyan-400 scale-110' : 'bg-gray-500 hover:bg-gray-400'}`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetailModal;
