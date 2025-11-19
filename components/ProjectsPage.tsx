import React from 'react';
import { PROJECTS_DATA } from '../constants';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div 
      className="relative group rounded-lg overflow-hidden bg-gray-800 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-accent-beige/20 cursor-pointer"
      onClick={onClick}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      >
        <div className="w-full h-full animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,#F5F5DC_20%,#F5F5DC_25%,transparent_60%)]"></div>
      </div>
      <div className="absolute inset-px bg-gray-800 rounded-[7px]"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="h-48 overflow-hidden">
          <img 
            src={project.thumbnail} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" 
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
          <p className="text-neutral-400 flex-grow mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold bg-accent-beige/20 text-accent-beige px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProjectsPageProps {
  onProjectSelect: (project: Project) => void;
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onProjectSelect }) => {
  return (
    <section className="py-12 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">
          Projects & Case Studies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map(project => (
            <ProjectCard 
              key={project.title} 
              project={project}
              onClick={() => onProjectSelect(project)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
