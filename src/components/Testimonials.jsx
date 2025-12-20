import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        quote: "AIXOR transformed our brand identity completely. The attention to detail and creative direction exceeded our expectations.",
        name: "Sarah Jenkins",
        handle: "@sarahj_tech",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "Working with the team was seamless. They understood our vision immediately and delivered a website that drives real conversions.",
        name: "Michael Chen",
        handle: "@mchen_builds",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "The best design decision we made this year. Responsive, professional, and undeniably creative. Highly recommended.",
        name: "Elena Rodriguez",
        handle: "@elena_omni",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "Our productivity skyrocketed after implementing their solution. The UI is intuitive and the performance is unmatched.",
        name: "David Kim",
        handle: "@dkim_dev",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "Exceptional quality and support. They truly care about the user experience and it shows in every pixel.",
        name: "Jessica Lee",
        handle: "@jess_creates",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "A game-changer for our workflow. The integration was smooth and the results were immediate.",
        name: "Tom Wilson",
        handle: "@tom_wils",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "Clean code, stunning visuals, and great communication. What more could you ask for?",
        name: "Emily Davis",
        handle: "@emily_d",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "Simply brilliant. The team went above and beyond to ensure our launch was a success.",
        name: "Ryan Park",
        handle: "@rpark22",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150"
    },
    {
        quote: "I've worked with many agencies, but AIXOR stands out. Their strategic approach is refreshing.",
        name: "Lisa Wong",
        handle: "@lisa_w",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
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
                <p className="text-xs text-gray-400">{item.handle}</p>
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

const Testimonials = () => {
    // Split data into 3 columns
    const col1 = [testimonials[0], testimonials[3], testimonials[6]];
    const col2 = [testimonials[1], testimonials[4], testimonials[7]];
    const col3 = [testimonials[2], testimonials[5], testimonials[8]];

    return (
        <section className="bg-white py-24 px-6 md:px-12 border-b border-gray-200 overflow-hidden relative" id="testimonials">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 px-4">
                    <span className="text-sm font-medium text-purple-600 tracking-widest uppercase mb-4 block">
                        Testimonials
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display text-black">
                        What our users <span className="text-gray-400 italic">say</span>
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
            </div>
        </section>
    );
};

export default Testimonials;
