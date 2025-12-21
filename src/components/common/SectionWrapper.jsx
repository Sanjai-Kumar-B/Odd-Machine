import React from 'react';

const SectionWrapper = ({ children, className = "", id = "", withNoise = false, overflowVisible = false }) => {
    return (
        <section id={id} className={`relative py-16 md:py-24 px-6 md:px-12 ${overflowVisible ? 'overflow-visible' : 'overflow-hidden'} ${className}`}>
            {/* Noise Texture */}
            {withNoise && (
                <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none z-10 mix-blend-overlay"></div>
            )}

            <div className="max-w-7xl mx-auto h-full w-full">
                {children}
            </div>
        </section>
    );
};

export default SectionWrapper;
