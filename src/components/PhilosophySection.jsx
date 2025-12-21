import React from 'react';
import { motion } from 'framer-motion';

import SectionWrapper from './common/SectionWrapper';

const PhilosophySection = () => {
    // Container that orchestrates the stagger
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.15, // Delay between each child's animation
                delayChildren: 0.1     // Initial delay
            }
        }
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 40,
            filter: 'blur(10px)'
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: 0.9,
                ease: [0.25, 0.4, 0.25, 1] // Custom ease for smooth reveal
            }
        }
    };

    return (
        <SectionWrapper className="bg-black text-white min-h-0 md:min-h-[90vh] flex items-center" withNoise={false}>
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

                {/* Left Side – Credibility & Experience */}
                <div className="flex flex-col justify-between space-y-12 lg:space-y-0 h-full">

                    {/* Top Left: Credibility Block */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={itemVariants}
                        className="space-y-3 max-w-sm"
                    >
                        <h3 className="text-white font-display font-medium text-base uppercase tracking-wider">
                            Problem-First Approach
                        </h3>
                        <div className="flex text-yellow-500 text-xs gap-1">
                            {'★★★★★'}
                        </div>
                        <blockquote className="text-secondary text-base leading-relaxed italic">
                            “We don’t start with tools or trends. We start with the problem, the constraints, and the outcome that actually matters.”
                        </blockquote>
                        <p className="text-secondary text-sm font-medium">— NXRA Insights Team</p>
                    </motion.div>

                    {/* Bottom Left: Built With Intent */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            ...itemVariants,
                            visible: { ...itemVariants.visible, transition: { duration: 0.9, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] } }
                        }}
                        className="space-y-3 max-w-sm"
                    >
                        <h4 className="text-white font-display font-medium text-base uppercase tracking-wider">
                            Built With Intent
                        </h4>
                        <p className="text-secondary text-base leading-relaxed">
                            Every system we build is designed with purpose, precision, and responsibility.
                        </p>
                    </motion.div>

                </div>

                {/* Right Side – Main Content */}
                <motion.div
                    className="flex flex-col justify-center space-y-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-150px" }}
                >

                    {/* 1. Header Line */}
                    <motion.h4 variants={itemVariants} className="text-white font-display font-medium text-4xl mb-2">
                        In a market of
                    </motion.h4>

                    {/* 2. Big Number */}
                    <motion.div variants={itemVariants} className="relative inline-block w-full">
                        <h2 className="text-[140px] md:text-[200px] lg:text-[240px] leading-[0.85] font-space font-bold tracking-tighter text-white">
                            9,999
                        </h2>
                    </motion.div>

                    {/* 3. Headline */}
                    <motion.h3 variants={itemVariants} className="text-2xl md:text-3xl lg:text-4xl font-space font-bold leading-[1.2] text-white mt-8 mb-8">
                        look-alike tech companies, only well-engineered systems actually scale and survive.
                    </motion.h3>

                    {/* 4. Divider */}
                    <motion.div variants={itemVariants} className="w-full h-px bg-white/10 my-8"></motion.div>

                    {/* 5. Paragraph */}
                    <motion.p variants={itemVariants} className="text-secondary text-base md:text-lg leading-relaxed max-w-xl">
                        NXRA Insights exists to bring clarity to complex technology. We design and build smart systems—software, and AI—that are purposeful, scalable, and built for the real world, not just pitch decks.
                    </motion.p>

                </motion.div>

            </div>
        </SectionWrapper>
    );
};

export default PhilosophySection;
