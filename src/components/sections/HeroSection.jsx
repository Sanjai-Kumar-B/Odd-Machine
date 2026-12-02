import React from 'react';
import { motion } from 'framer-motion';
import MetallicLogo from '../common/MetallicLogo';

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-24 pb-12 px-6 md:px-0">
            {/* Noise Texture */}
            <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none z-50 mix-blend-overlay"></div>


            {/* Content Container - Full Height for relative positioning on Desktop */}
            <motion.div
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1]
                }}
                className="relative w-full max-w-7xl mx-auto min-h-[60vh] md:h-[80vh] flex flex-col md:block z-10"
            >
                <div className="relative mb-8 flex justify-center md:mb-0 md:absolute md:inset-0 md:items-start md:justify-end md:pt-8 md:pr-8 z-0 pointer-events-none">
                    <div className="pointer-events-auto w-64 sm:w-80 md:w-[420px] lg:w-[500px] opacity-85 md:opacity-90">
                        <MetallicLogo />
                    </div>
                </div>

                {/* Top Left: Quote and Author */}
                <div className="md:absolute md:top-12 md:left-8 max-w-md space-y-8 mb-12 md:mb-0 relative z-30">
                    <div className="space-y-6">
                        <div className="w-4 h-4 bg-[#ccfc0a] rounded-full shadow-[0_0_12px_rgba(204,252,10,0.6)]"></div>
                        <p className="text-gray-400 font-sans text-sm md:text-base leading-relaxed">
                            At ODD MACHINE, we design and build technology solutions that solve real-world problems.
                            <br /><br />
                            From scalable software and intelligent systems to digital growth strategies, we help ideas move from concept to execution with precision and purpose.
                        </p>
                    </div>
                </div>

                {/* Bottom Left: Main Heading */}
                <div className="md:absolute md:bottom-12 md:left-8 mb-12 md:mb-0 relative z-30">
                    <h1 className="font-display text-5xl md:text-8xl lg:text-9xl text-white leading-[0.9] tracking-tight">
                        <span className="italic block mb-2 font-light text-[#ccfc0a]">Ideas</span>
                        <span className="block font-normal">Built Into Reality</span>
                    </h1>
                </div>

                {/* Bottom Right: CTA */}
                <div className="md:absolute md:bottom-12 md:right-8 relative z-30">
                    <a
                        href="#"
                        className="group flex items-center justify-between w-full md:w-auto gap-4 px-8 py-4 bg-transparent border border-white/20 rounded-full text-white font-medium hover:bg-[#ccfc0a] hover:border-[#ccfc0a] hover:text-black hover:shadow-[0_0_25px_rgba(204,252,10,0.4)] transition-all duration-300 backdrop-blur-md"
                    >
                        <span>Let’s Build Together</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" transform="rotate(-45 12 12)" />
                        </svg>
                    </a>
                </div>

            </motion.div>
        </section>
    );
};

export default HeroSection;
