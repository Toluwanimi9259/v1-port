import React, { useEffect, useState } from "react";

const DetailSection = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-2 font-sans">{title}</h3>
    <div className="text-neutral-300 leading-relaxed font-paragraph text-sm">{children}</div>
  </div>
);

const ProjectDetailModal = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (project) {
      setCurrentImageIndex(0);
    }
  }, [project]);

  if (!project) return null;

  const hasMultipleImages = project.detailImage && project.detailImage.length > 1;

  const handleNextImage = (e) => {
    e.stopPropagation();
    if (currentImageIndex < project.detailImage.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div 
        className="relative bg-[#0d0d0d] border border-neutral-800 rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col z-10 transition-all duration-300 transform scale-100 opacity-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
      >
        {/* Header */}
        <header className="flex items-center justify-between p-5 border-b border-neutral-800 flex-shrink-0 bg-[#0d0d0d]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-sans">{project.industry}</span>
            <h2 id="project-title" className="text-2xl font-bold text-white uppercase tracking-tight mt-1 font-sans">{project.title}</h2>
          </div>
          <button 
            onClick={onClose} 
            className="text-neutral-400 hover:text-white bg-neutral-900 hover:bg-neutral-800 rounded-full p-2.5 transition-colors duration-200 cursor-pointer"
            aria-label="Close project details"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Column: Details */}
          <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto bg-[#0a0a0a] border-r border-neutral-800">
            <DetailSection title="The Challenge / Problem">
              <p className="text-neutral-300 font-paragraph">{project.problem}</p>
            </DetailSection>
            
            <DetailSection title="The Automation / Solution">
              <p className="text-neutral-300 font-paragraph">{project.solution}</p>
            </DetailSection>
            
            <DetailSection title="The Outcome / Business Impact">
              <p className="text-neutral-300 font-paragraph font-bold">{project.outcome}</p>
            </DetailSection>
            
            <DetailSection title="Technologies Deployed">
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map(tag => (
                  <span key={tag} className="bg-neutral-900 text-neutral-300 border border-neutral-850 text-xs font-medium px-3.5 py-1.5 rounded-full font-paragraph">
                    {tag}
                  </span>
                ))}
              </div>
            </DetailSection>

            <div className="border-t border-neutral-850 mt-8 pt-4 text-xs text-neutral-500 font-paragraph flex justify-between">
              <span>Published: {project.publishedDate}</span>
              <span>Case Study Ref: LEIGH-BPA-{project.industry.substring(0, 3).toUpperCase()}</span>
            </div>
          </div>

          {/* Right Column: Image Slideshow */}
          <div className="w-full md:w-1/2 bg-black flex flex-col items-center justify-center p-6 md:p-8 overflow-hidden relative min-h-[300px]">
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              <img 
                src={project.detailImage[currentImageIndex]} 
                alt={`${project.title} diagram ${currentImageIndex + 1}`} 
                className="max-w-full max-h-[55vh] w-auto h-auto object-contain rounded-xl shadow-2xl transition-all duration-300"
              />
            </div>
            
            {hasMultipleImages && (
              <>
                {/* Slideshow Controls */}
                <div className="absolute top-1/2 left-4 right-4 flex justify-between transform -translate-y-1/2 pointer-events-none">
                  <button 
                    onClick={handlePrevImage}
                    disabled={currentImageIndex === 0}
                    className="bg-black/60 text-white rounded-full p-2.5 disabled:opacity-20 disabled:cursor-not-allowed hover:bg-neutral-900 transition-colors pointer-events-auto shadow-md border border-neutral-800 cursor-pointer"
                    aria-label="Previous image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={handleNextImage}
                    disabled={currentImageIndex === project.detailImage.length - 1}
                    className="bg-black/60 text-white rounded-full p-2.5 disabled:opacity-20 disabled:cursor-not-allowed hover:bg-neutral-900 transition-colors pointer-events-auto shadow-md border border-neutral-800 cursor-pointer"
                    aria-label="Next image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Slideshow Indicators */}
                <div className="absolute bottom-6 flex space-x-2 bg-neutral-900/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-neutral-800">
                  {project.detailImage.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${currentImageIndex === index ? "bg-cyan-400 scale-125" : "bg-neutral-600 hover:bg-neutral-400"}`}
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
