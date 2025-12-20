import React from 'react';
import { motion } from 'framer-motion';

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

const projects = [
  {
    id: 1,
    title: "Nxra InspireIQ",
    category: "AI / SaaS Platform",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop",
    size: "tall"
  },
  {
    id: 2,
    title: "E-comm Clothing Website",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    size: "wide"
  },
  {
    id: 3,
    title: "Medicine delivery App",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
    size: "wide"
  }
];

const ProjectsSection = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-12 border-b border-gray-200 relative" id="projects">
      {/* Noise Texture */}
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none z-10"></div>


      <div className="max-w-7xl mx-auto">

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
            <a href="#" className="inline-flex items-center gap-2 text-black hover:text-gray-600 transition-colors group">
              <span className="text-sm uppercase tracking-widest">View all</span>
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
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              // First item spans 2 rows, others span 1 row
              className={`group relative rounded-[2rem] overflow-hidden cursor-pointer ${index === 0 ? 'lg:row-span-2 lg:h-full' : 'h-full'}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-8 flex justify-between items-end">
                <div>
                  <h3 className="text-2xl md:text-3xl font-display text-white mb-2 transform bg-clip-text">
                    {project.title}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-300 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                    {project.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ProjectsSection;
