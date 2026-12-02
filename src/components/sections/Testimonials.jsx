import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        name: "Santhosh Kumar",
        location: "Coimbatore, Tamil Nadu",
        quote: "ODD MACHINE understood our requirements clearly and helped us turn our idea into a functional digital solution. The team was responsive, technically strong, and focused on delivering what we actually needed.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
        name: "Nivetha S",
        location: "Chennai, Tamil Nadu",
        quote: "We were looking for a reliable team to develop our business website. ODD MACHINE delivered a clean, modern experience with great attention to detail. The overall process was smooth and professional.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
        name: "Karthikeyan M",
        location: "Salem, Tamil Nadu",
        quote: "What impressed us most was their problem-first approach. Instead of suggesting unnecessary features, they understood our workflow and proposed a practical solution that made our operations easier.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    },
    {
        name: "Priya Raj",
        location: "Madurai, Tamil Nadu",
        quote: "The team brought our concept to life with a well-designed application. Their communication, technical execution, and willingness to understand our expectations made the experience worthwhile.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
    },
    {
        name: "Mohammed Faizal",
        location: "Tiruchirappalli, Tamil Nadu",
        quote: "Working with ODD MACHINE gave us a better understanding of how technology can improve business operations. Their approach to software development and automation is practical, thoughtful, and forward-looking.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    }
];

const TestimonialCard = ({ item }) => (
    <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
        <p className="text-gray-600 leading-relaxed mb-6 text-sm">"{item.quote}"</p>
        <div className="flex items-center gap-3">
            <img
                src={item.image}
                alt={item.name}
                className="w-10 h-10 rounded-full object-cover border border-white/10"
            />
            <div>
                <h4 className="text-black font-medium text-sm">{item.name}</h4>
                <p className="text-xs text-gray-400">{item.location || item.handle}</p>
            </div>
        </div>
    </div>
);

const TestimonialColumn = ({ items, duration, reverse }) => (
    <div className="">
        <motion.div
            initial={{ y: reverse ? "-50%" : "0%" }}
            animate={{ y: reverse ? "0%" : "-50%" }}
            transition={{
                duration: duration || 20,
                repeat: Infinity,
                ease: "linear"
            }}
            className="flex flex-col gap-6 pb-6"
        >
            {[...items, ...items].map((item, i) => (
                <TestimonialCard key={i} item={item} />
            ))}
        </motion.div>
    </div>
);

import SectionWrapper from '../common/SectionWrapper';

const Testimonials = () => {
    // Split data into 3 columns
    const col1 = [testimonials[0], testimonials[3], testimonials[1]];
    const col2 = [testimonials[1], testimonials[4], testimonials[2]];
    const col3 = [testimonials[2], testimonials[0], testimonials[4]];

    return (
        <SectionWrapper className="bg-white border-b border-gray-200" id="testimonials">
            <div className="text-center mb-16 px-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black text-xs font-medium tracking-widest uppercase mb-4 border border-black/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ccfc0a] shadow-[0_0_8px_#ccfc0a]"></span>
                    <span className="text-white">Testimonials</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display text-black">
                    What our users <span className="bg-black text-[#ccfc0a] px-3 py-0.5 rounded-xl italic inline-block shadow-sm">say</span>
                </h2>
            </div>

            {/* Marquee Container with Gradient Mask */}
            <div
                className="relative h-[600px] overflow-hidden"
                style={{
                    maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
                }}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <TestimonialColumn items={col1} duration={45} />
                    <TestimonialColumn items={col2} duration={50} reverse />
                    <TestimonialColumn items={col3} duration={48} />
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Testimonials;
