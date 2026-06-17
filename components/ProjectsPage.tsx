import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS_DATA } from '../constants';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  variants: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, variants }) => {
  return (
    <motion.div 
      variants={variants}
      whileHover={{ y: -8, scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      className="relative group rounded-lg overflow-hidden bg-gray-800/40 border border-gray-700/30 cursor-pointer shadow-lg hover:shadow-cyan-500/10 transition-shadow duration-300"
      onClick={onClick}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      >
        <div className="w-full h-full animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,#F5F5DC_20%,#F5F5DC_25%,transparent_60%)]"></div>
      </div>
      <div className="absolute inset-px bg-gray-900/90 rounded-[7px] -z-0"></div>
      
      <div className="relative z-10 flex flex-col h-full bg-transparent">
        <div className="h-48 overflow-hidden relative">
          <div className="absolute inset-0 bg-gray-950/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
          <img 
            src={project.thumbnail} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" 
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-200">{project.title}</h3>
          <p className="text-neutral-400 flex-grow mb-6 text-sm leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold bg-accent-beige/10 text-accent-beige border border-accent-beige/20 px-3 py-1 rounded-full group-hover:border-cyan-400/30 group-hover:text-cyan-400 transition-colors duration-300">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface ProjectsPageProps {
  onProjectSelect: (project: Project) => void;
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onProjectSelect }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 60, damping: 15 },
    },
  };

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center"
        >
          Projects & Case Studies
          <span className="block w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full"></span>
        </motion.h2>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {PROJECTS_DATA.map(project => (
            <ProjectCard 
              key={project.title} 
              project={project}
              variants={cardVariants}
              onClick={() => onProjectSelect(project)} 
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsPage;
