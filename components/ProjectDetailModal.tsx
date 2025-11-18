import React, { useEffect, useState } from 'react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

const DetailSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-2">{title}</h3>
    <div className="text-neutral-200">{children}</div>
  </div>
);

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (project) {
      setCurrentImageIndex(0);
      // Delay visibility to allow the component to mount first, then animate
      const timer = setTimeout(() => setIsVisible(true), 10);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [project]);

  const handleClose = () => {
    setIsVisible(false);
    // Delay closing to allow the animation to finish
    setTimeout(onClose, 300); 
  };
  
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleNextImage = () => {
    if (project && currentImageIndex < project.detailImage.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };
  
  if (!project) return null;

  const hasMultipleImages = project.detailImage.length > 1;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleBackdropClick}
      ></div>
      
      <div 
        className={`relative bg-gray-900/50 border border-gray-700 backdrop-blur-xl rounded-lg shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col transition-[transform,opacity] duration-500 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
      >
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
          <h2 id="project-title" className="text-xl font-bold text-white">{project.title}</h2>
          <button 
            onClick={handleClose} 
            className="text-gray-400 hover:text-white bg-gray-700/50 rounded-full p-1.5"
            aria-label="Close project details"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Left Column: Details */}
          <div className="w-full lg:w-1/3 p-6 md:p-8 text-sm overflow-y-auto">
            <DetailSection title="My role">
              <p>{project.role}</p>
            </DetailSection>

            <DetailSection title="Project description">
              <p className="font-semibold text-neutral-300">Industry: <span className="font-normal">{project.industry}</span></p>
              <p className="mt-4 font-semibold text-neutral-300">Problem:</p>
              <p>{project.problem}</p>
              <p className="mt-4 font-semibold text-neutral-300">Solution:</p>
              <p>{project.solution}</p>
              <p className="mt-4 font-semibold text-neutral-300">Outcome:</p>
              <p>{project.outcome}</p>
            </DetailSection>
            
            <DetailSection title="Skills and deliverables">
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="bg-gray-700 text-cyan-300 text-xs font-medium px-3 py-1.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </DetailSection>

            <div className="border-t border-gray-700 mt-6 pt-4 text-xs text-neutral-500">
              <p>Published on {project.publishedDate}</p>
              <a href="#" className="mt-2 text-red-500 hover:underline">Report an issue</a>
            </div>
          </div>

          {/* Right Column: Image Slideshow */}
          <div className="w-full lg:w-2/3 bg-gray-900 flex flex-col items-center justify-center p-6 md:p-8 overflow-hidden relative">
            <img 
              src={project.detailImage[currentImageIndex]} 
              alt={`${project.title} diagram ${currentImageIndex + 1}`} 
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-md shadow-lg"
            />
            
            {hasMultipleImages && (
              <>
                {/* Slideshow Controls */}
                <div className="absolute top-1/2 left-2 right-2 flex justify-between transform -translate-y-1/2">
                  <button 
                    onClick={handlePrevImage}
                    disabled={currentImageIndex === 0}
                    className="bg-black/30 text-white rounded-full p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black/50 transition-colors"
                    aria-label="Previous image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                  </button>
                  <button 
                    onClick={handleNextImage}
                    disabled={currentImageIndex === project.detailImage.length - 1}
                    className="bg-black/30 text-white rounded-full p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black/50 transition-colors"
                    aria-label="Next image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>

                {/* Slideshow Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {project.detailImage.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full ${currentImageIndex === index ? 'bg-white' : 'bg-gray-500'} hover:bg-white/80 transition-colors`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
