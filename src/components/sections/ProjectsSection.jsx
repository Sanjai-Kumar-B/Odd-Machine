import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../common/SectionWrapper';
import { projects } from '../../data/projects';

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const gridVariants = {
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut"
    }
  }
};

const featuredProjects = projects.filter((project) => project.featured);

const ProjectsSection = ({ onViewAll }) => {
  const handleViewAll = (e) => {
    if (onViewAll) {
      e.preventDefault();
      onViewAll('/projects');
    }
  };

  return (
    <SectionWrapper className="bg-white border-b border-gray-200" id="projects" withNoise={true}>
      {/* Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-end">
        <motion.div
          className="lg:col-span-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <span className="text-sm font-medium text-black font-mono mb-6 block">
            // Work & Case Studies
          </span>
          <p className="text-2xl md:text-4xl text-black font-display leading-tight">
            We collaborate with our clients from concept to delivery—building technology solutions that are not only well-designed, but engineered to deliver measurable impact.
          </p>
        </motion.div>

        <div className="lg:col-span-4 lg:text-right">
          <a
            href="/projects"
            onClick={handleViewAll}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-black text-white hover:bg-[#ccfc0a] hover:text-black hover:shadow-[0_0_20px_rgba(204,252,10,0.35)] transition-all duration-300 group"
          >
            <span className="text-xs font-medium uppercase tracking-widest">View all ({projects.length})</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bento Grid */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 auto-rows-[300px]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={gridVariants}
      >
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={handleViewAll}
            className={`group relative rounded-[2rem] overflow-hidden cursor-pointer ${
              index === 0
                ? 'lg:row-span-2 lg:h-full'
                : index === 3
                ? 'lg:col-span-2 h-full'
                : 'h-full'
            }`}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 opacity-90 transition-opacity duration-300"></div>

            {/* Content */}
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
              <div>
                <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#ccfc0a] mb-2">
                  {project.client}
                </span>
                <h3 className="text-2xl md:text-3xl font-display text-white">
                  {project.title}
                </h3>
              </div>
              <div className="sm:text-right shrink-0">
                <span className="text-xs md:text-sm text-gray-200 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                  {project.category}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default ProjectsSection;
