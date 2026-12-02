import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
    {
        id: "01",
        title: "Web Development",
        description: "Scalable, secure, and performance-driven web applications. We build responsive platforms, internal dashboards, and custom systems designed for reliability and long-term growth.",
        detailsTitle: "Use cases:",
        details: "Business websites · Admin panels · Web apps · Portals",
        hoverLine: "Web → Built for performance and scale",
        image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop"
    },
    {
        id: "02",
        title: "App Development",
        description: "Native and cross-platform mobile applications built for real users. From idea validation to deployment, we create apps that are intuitive, scalable, and production-ready.",
        detailsTitle: "Platforms:",
        details: "Android · iOS · Flutter",
        hoverLine: "App → Designed for real users",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: "03",
        title: "Custom Industry Softwares",
        description: "Tailored software solutions engineered to solve specific industry challenges. We develop robust, scalable applications that streamline your unique business operations.",
        detailsTitle: "Domains:",
        details: "ERP · CRM · SAAS · Automation",
        hoverLine: "Software → Tailored for your industry",
        image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=1506&auto=format&fit=crop"
    }
];

import SectionWrapper from '../common/SectionWrapper';

const ServicesSection = () => {
    const [activeId, setActiveId] = useState("02"); // Default active item (Middle one usually looks balanced)

    return (
        <SectionWrapper className="bg-white" id="services">
            <div className="mb-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-black mb-6">
                        What We Do Best
                    </h2>
                    <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed">
                        From applications to automation, we help organizations build, scale, and optimize technology that matters.
                    </p>
                </motion.div>
            </div>

            {/* Accordion Container */}
            <div className="">
                <div className="h-auto md:h-[600px] flex flex-col md:flex-row bg-black rounded-3xl overflow-hidden shadow-2xl">
                    {services.map((service) => {
                        const isActive = activeId === service.id;

                        return (
                            <motion.div
                                key={service.id}
                                layout
                                onHoverStart={() => setActiveId(service.id)}
                                onClick={() => setActiveId(service.id)}
                                className={`relative border-r border-white/10 overflow-hidden cursor-pointer transition-all duration-700 ease-[0.25,1,0.5,1] ${isActive ? 'flex-[3]' : 'flex-[1]'}`}
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0 z-0">
                                    <div className="absolute inset-0 bg-black/40 z-10"></div> {/* Overlay */}
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className={`w-full h-full object-cover transition-all duration-1000 ${isActive ? 'grayscale-0 scale-110' : 'grayscale scale-100'}`}
                                    />
                                </div>

                                {/* Content Overlay */}
                                <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80"></div>

                                {/* Main Content Content */}
                                <div className="relative z-30 h-full p-8 md:p-10 flex flex-col justify-between">

                                    {/* Link/ID & Hover Line */}
                                    <div className="flex justify-between items-start">
                                        <span className={`font-mono text-sm tracking-widest px-2 py-1 rounded transition-colors duration-300 ${isActive ? 'text-[#ccfc0a] border border-[#ccfc0a]/40 bg-[#ccfc0a]/10' : 'text-white/60 border border-white/20'}`}>
                                            {service.id}
                                        </span>

                                        {/* Hover Micro-line */}
                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.span
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: 10 }}
                                                    className="hidden md:block text-xs font-medium text-white/90 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10"
                                                >
                                                    {service.hoverLine}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Bottom Info */}
                                    <div>
                                        <motion.h3
                                            layout="position"
                                            className={`text-3xl md:text-4xl font-display font-medium text-white mb-4 leading-tight origin-left ${isActive ? 'scale-100' : 'scale-90 opacity-80'}`}
                                        >
                                            {service.title}
                                        </motion.h3>

                                        <AnimatePresence mode="wait">
                                            {isActive && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0, y: 20 }}
                                                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                                                    exit={{ opacity: 0, height: 0, y: 10 }}
                                                    transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
                                                    className="space-y-6"
                                                >
                                                    <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
                                                        {service.description}
                                                    </p>

                                                    {/* Details / Use Cases */}
                                                    <div className="pt-6 border-t border-white/15">
                                                        <span className="block text-xs font-bold text-white/50 uppercase tracking-widest mb-3">
                                                            {service.detailsTitle}
                                                        </span>
                                                        <div className="flex flex-wrap gap-2">
                                                            {service.details.split(' · ').map((item, i) => (
                                                                <span key={i} className="text-sm font-medium text-white bg-white/10 border border-white/10 px-3 py-1.5 rounded-full">
                                                                    {item}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default ServicesSection;
