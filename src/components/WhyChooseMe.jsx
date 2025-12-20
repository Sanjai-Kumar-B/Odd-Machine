import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseMe = () => {
    // Determine card style based on index (Alternating Black/White)
    // Even indices: Black (Positive style), Odd indices: White (Negative style originally, now just alternate)
    const comparisonData = [
        {
            title: 'Engineering-First Approach',
            description: 'We prioritize architecture, scalability, and real-world constraints to ensure solutions are reliable, maintainable, and future-ready.'
        },
        {
            title: 'Problem-Focused Execution',
            description: 'Every project begins with understanding the actual problem—business, technical, and operational—before selecting tools or technologies.'
        },
        {
            title: 'Built for Real-World Use',
            description: 'Our systems are designed to perform beyond demos, accounting for users, environments, and long-term evolution.'
        },
        {
            title: 'Collaborative & Transparent Workflow',
            description: 'Clients work closely with the technical team throughout the process, with clear communication and shared decision-making.'
        },
        {
            title: 'Scalable by Design',
            description: 'Whether it’s an MVP or a growing system, we design solutions that can evolve without unnecessary rework.'
        },
        {
            title: 'Cross-Domain Expertise',
            description: 'From software and AI to hardware and automation, we bring a holistic perspective to complex problems.'
        }
    ];

    return (
        <section className="py-24 bg-gray-50 text-black relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-24">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/10 bg-black/5 backdrop-blur-sm mb-6">
                        <div className="w-1.5 h-1.5 rounded-full bg-black relative">
                            <div className="absolute inset-0 bg-black blur-[2px]"></div>
                        </div>
                        <span className="text-xs font-medium tracking-wide text-gray-600 uppercase">Why choose us</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-4 text-black">
                        Why Partner With <span className="text-gray-500">NXRA Insights</span>
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Built on clarity, execution, and responsibility
                    </p>
                </div>

                {/* Stacking Cards Container */}
                <div className="max-w-4xl mx-auto flex flex-col gap-8 pb-24">
                    {comparisonData.map((item, index) => {
                        const topOffset = 120 + (index * 20);
                        const isBlackCard = index % 2 === 0;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                style={{
                                    position: 'sticky',
                                    top: `${topOffset}px`,
                                    zIndex: index
                                }}
                                className={`group p-10 md:p-14 rounded-[32px] transition-all duration-300 w-full mb-8 ${isBlackCard
                                        ? 'bg-gradient-to-br from-black via-neutral-900 to-neutral-800 text-white shadow-2xl border border-white/10'
                                        : 'bg-gradient-to-br from-white via-gray-50 to-gray-100 text-black border border-gray-200 shadow-xl'
                                    }`}
                            >
                                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 text-center md:text-left">
                                    {/* Icon - Always Tick Mark now */}
                                    <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center border shadow-sm ${isBlackCard
                                            ? 'bg-white/10 border-white/10 text-white'
                                            : 'bg-white border-gray-100 text-gray-500' /* Grey text for tick on white card */
                                        }`}>
                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <h3 className={`text-3xl md:text-4xl font-display mb-4 ${isBlackCard ? 'text-white' : 'text-black'}`}>
                                            {item.title}
                                        </h3>
                                        <p className={`leading-relaxed text-lg md:text-xl max-w-2xl ${isBlackCard ? 'text-gray-300' : 'text-gray-500'}`}>
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default WhyChooseMe;
