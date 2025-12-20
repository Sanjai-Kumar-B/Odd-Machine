import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    {
        id: 1,
        label: 'Engineering Hours Invested',
        value: '5k+',
        image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800',
        type: 'image'
    },
    {
        id: 2,
        label: 'Code & Design Iterations',
        value: '1k+',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
        type: 'image'
    },
    {
        id: 3,
        label: 'Tools & Frameworks Explored',
        value: '25+',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        type: 'image'
    },
    {
        id: 4,
        label: 'Systems Tested Under Load',
        value: '100+',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bbcbf?auto=format&fit=crop&q=80&w=800',
        type: 'image'
    }
];
const AboutUs = () => {
    return (
        <section className="bg-black py-24 px-6 md:px-12 relative overflow-hidden">
            {/* Noise Texture */}
            <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none z-10 mix-blend-overlay"></div>



            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-display text-white mb-4"
                    >
                        Focused execution. Real progress. <span className="text-gray-400 block mt-2">Consistent results</span>
                    </motion.h2>
                </div>



                {/* Grid with Staggered Alignment (items-start + margin top for alternates) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative overflow-hidden group rounded-[32px] aspect-square flex flex-col justify-between p-8 border border-white/5 transition-transform duration-500 hover:-translate-y-2
                ${index % 2 === 0 ? 'lg:mt-12' : ''}
              `}
                        >
                            {/* Background Image if type is image */}
                            {stat.type === 'image' && (
                                <>
                                    <div className="absolute inset-0">
                                        <img
                                            src={stat.image}
                                            alt={stat.label}
                                            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"></div>
                                </>
                            )}

                            {/* Background for Dark cards */}
                            {stat.type === 'dark' && (
                                <div className="absolute inset-0 bg-[#0a0a0a] group-hover:bg-[#111] transition-colors duration-300"></div>
                            )}



                            {/* Content */}
                            <div className="relative z-10 flex justify-between items-start w-full">
                                <span className="text-sm font-medium text-white/60 uppercase tracking-widest">{`0${index + 1}.`}</span>
                                <span className="text-sm font-medium text-white text-right ml-4">{stat.label}</span>
                            </div>

                            <div className="relative z-10 flex justify-between items-end w-full">
                                <span className="text-6xl md:text-7xl font-display font-medium text-white tracking-tighter">
                                    {stat.value}
                                </span>
                                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">


                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19L19 5M19 5H9M19 5V15" />
                                    </svg>
                                </div>
                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default AboutUs;
