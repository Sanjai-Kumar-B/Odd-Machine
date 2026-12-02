import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SectionWrapper from '../components/common/SectionWrapper';
import { projects } from '../data/projects';

const categories = ['All', 'Enterprise & Ops', 'Education', 'Commercial & Finance', 'Automation'];

const ProjectsPage = ({ onNavigate }) => {
    const [activeGroup, setActiveGroup] = useState('All');

    const filteredProjects = useMemo(() => {
        if (activeGroup === 'All') return projects;
        return projects.filter((project) => project.group === activeGroup);
    }, [activeGroup]);

    const handleGoHome = (e, targetHash = '') => {
        if (onNavigate) {
            e.preventDefault();
            onNavigate('/', targetHash);
        }
    };

    return (
        <div className="bg-black min-h-screen text-white font-sans selection:bg-[#ccfc0a] selection:text-black">
            <Navbar onNavigate={onNavigate} currentPage="projects" />

            {/* Dark Hero Header */}
            <section className="relative bg-black text-white pt-36 pb-20 px-6 md:px-12 overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none z-10 mix-blend-overlay"></div>

                <div className="max-w-7xl mx-auto relative z-20">
                    {/* Back Navigation */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mb-10"
                    >
                        <a
                            href="/"
                            onClick={(e) => handleGoHome(e)}
                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-[#ccfc0a] transition-colors group"
                        >
                            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Back to Home
                        </a>
                    </motion.div>

                    {/* Title Block */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-widest uppercase mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ccfc0a] shadow-[0_0_8px_#ccfc0a]"></span>
                            <span className="text-white">Work & Case Studies</span>
                        </div>

                        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl text-white leading-[1.02] tracking-tight mb-6">
                            Systems Engineered for <span className="text-[#ccfc0a] italic font-light">Real-World</span> Operations
                        </h1>

                        <p className="text-gray-400 text-base md:text-xl leading-relaxed max-w-2xl">
                            From enterprise L&amp;D platforms for steel manufacturing and academic portals for engineering institutions to GST billing, CRM, HRM, inventory, and WhatsApp automation—explore the full suite of systems built by ODD MACHINE.
                        </p>
                    </motion.div>

                    {/* Filter Pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="flex flex-wrap gap-3 mt-12"
                    >
                        {categories.map((group) => {
                            const isActive = activeGroup === group;
                            const count = group === 'All'
                                ? projects.length
                                : projects.filter((p) => p.group === group).length;

                            return (
                                <button
                                    key={group}
                                    onClick={() => setActiveGroup(group)}
                                    className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 border ${
                                        isActive
                                            ? 'bg-[#ccfc0a] text-black border-[#ccfc0a] shadow-[0_0_20px_rgba(204,252,10,0.35)]'
                                            : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                    {group} <span className={`ml-1 font-mono text-xs ${isActive ? 'text-black/70' : 'text-gray-500'}`}>({count})</span>
                                </button>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* White Projects Catalog Grid */}
            <SectionWrapper className="bg-white text-black border-b border-gray-200" withNoise={true}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.04 }}
                            className="group bg-white border border-gray-200 rounded-[2rem] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <div>
                                {/* Visual Header */}
                                <div className="relative h-56 overflow-hidden bg-black">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>

                                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                                        <span className="font-mono text-xs tracking-widest text-[#ccfc0a] bg-black/75 backdrop-blur-md border border-[#ccfc0a]/30 px-2.5 py-1 rounded-full">
                                            {String(project.id).padStart(2, '0')}
                                        </span>
                                        <span className="text-xs text-white bg-white/15 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full">
                                            {project.category}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-4 left-5 right-5">
                                        <span className="text-xs font-mono uppercase tracking-wider text-gray-300 block">
                                            {project.client}
                                        </span>
                                    </div>
                                </div>

                                {/* Card Body */}
                                <div className="p-6 md:p-7">
                                    <h2 className="text-2xl font-display font-medium text-black mb-3 leading-snug">
                                        {project.title}
                                    </h2>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                        {project.description}
                                    </p>
                                </div>
                            </div>

                            {/* Card Footer Highlights */}
                            <div className="px-6 md:px-7 pb-7 pt-4 border-t border-gray-100">
                                <div className="flex flex-wrap gap-2">
                                    {project.highlights.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Bottom Inquiry CTA */}
                <div className="mt-20 rounded-[2rem] bg-black text-white p-8 md:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 border border-white/10">
                    <div className="max-w-2xl">
                        <span className="text-xs font-mono uppercase tracking-widest text-[#ccfc0a] mb-3 block">
                            // Custom Commercial &amp; Institutional Builds
                        </span>
                        <h3 className="text-3xl md:text-4xl font-display text-white mb-3">
                            Need a tailored system for your organization?
                        </h3>
                        <p className="text-gray-400 text-base leading-relaxed">
                            Whether it’s an institutional portal, GST-ready billing suite, ERP workflow, or automated WhatsApp integration, we engineer software built for your exact operations.
                        </p>
                    </div>
                    <a
                        href="/#contact"
                        onClick={(e) => handleGoHome(e, '#contact')}
                        className="shrink-0 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#ccfc0a] text-black font-semibold hover:bg-[#b3de09] shadow-[0_0_20px_rgba(204,252,10,0.4)] transition-all duration-300 group"
                    >
                        <span>Start a Project</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 8l4 4m0 0l-4 4m4-4H3" transform="rotate(-45 12 12)" />
                        </svg>
                    </a>
                </div>
            </SectionWrapper>

            <Footer onNavigate={onNavigate} />
        </div>
    );
};

export default ProjectsPage;
