import React from 'react';
import { motion } from 'framer-motion';

const teamMembers = [
    {
        name: "Ikta Sollork",
        role: "Founder / Data Analyst",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Gwen Chase",
        role: "AI Strategist",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "James Bond",
        role: "Automation Engineer",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Jenny Will",
        role: "SEO / Others",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Jan Wink",
        role: "Integration Specialist",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Lilli Math",
        role: "Client Manager",
        image: "https://images.unsplash.com/photo-1531123414780-f74242c2b052?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Marcus Ray",
        role: "Frontend Developer",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Sarah Lin",
        role: "UX Researcher",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
];

const SocialButton = () => (
    <button className="w-8 h-8 rounded-lg bg-black/5 border border-black/10 flex items-center justify-center text-black/50 hover:text-black hover:bg-black/10 hover:border-black/20 transition-all duration-300">
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    </button>
);

const TeamSection = () => {
    return (
        <section className="bg-black py-24 px-6 md:px-12 relative">




            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-medium text-gray-300 uppercase tracking-wider mb-6">

                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        Our Amazing Team
                    </div>
                    <h2 className="text-4xl md:text-6xl font-display text-white mb-4">
                        Get to Know <span className="text-gray-500 italic font-light">Us</span>
                    </h2>
                    <p className="text-gray-400 max-w-lg mx-auto">
                        Everything you need to collaborate, create, and scale, all in one place.
                    </p>
                </div>


                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-white border border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-4 flex flex-col-reverse justify-between gap-4 group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300" // Changed for compactness

                        >
                            <div className="flex flex-row items-end justify-between w-full">
                                <div>
                                    <h3 className="text-black font-medium text-base mb-0.5">{member.name}</h3>
                                    <p className="text-gray-500 text-xs">{member.role}</p>
                                </div>

                                <div className="flex gap-1.5">
                                    <SocialButton />
                                    <SocialButton />
                                    <SocialButton />
                                </div>
                            </div>

                            <div className="w-full aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-black/5 relative">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TeamSection;
