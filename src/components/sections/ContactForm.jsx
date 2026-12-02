import React from 'react';
import MetallicLogo from '../common/MetallicLogo';

import SectionWrapper from '../common/SectionWrapper';

const ContactForm = () => {
    return (
        <SectionWrapper className="bg-gradient-to-b from-white via-white via-30% to-black" id="contact" withNoise={false}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

                {/* Left Column: Form */}
                <div className="relative z-10">
                    <div className="col-span-1">
                        <h2 className="text-5xl md:text-7xl font-display text-black mb-6 tracking-tight">
                            Let's start a <br />
                            <span className="bg-black text-[#ccfc0a] px-3 py-0.5 rounded-xl italic inline-block shadow-sm">Project</span> together
                        </h2>
                        <p className="text-gray-600 mb-12 text-lg max-w-md leading-relaxed">
                            <span className="text-red-500 mr-2">*</span>
                            Whether you have a question or want to discuss a potential project, the team at ODD MACHINE is here to help.
                            Please share a few details below, and we’ll get back to you shortly.
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        {/* Full Name */}
                        <div>
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full bg-white rounded-2xl border border-gray-200 px-6 py-4 text-gray-900 placeholder-gray-400 shadow-inner focus:outline-none focus:border-black/20 focus:ring-1 focus:ring-black/20 transition-all"

                            />
                        </div>

                        {/* Email & Phone Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                                type="email"
                                placeholder="E-mail"
                                className="w-full bg-white rounded-2xl border border-gray-200 px-6 py-4 text-gray-900 placeholder-gray-400 shadow-inner focus:outline-none focus:border-black/20 focus:ring-1 focus:ring-black/20 transition-all"

                            />
                            <input
                                type="tel"
                                placeholder="Phone"
                                className="w-full bg-white rounded-2xl border border-gray-200 px-6 py-4 text-gray-900 placeholder-gray-400 shadow-inner focus:outline-none focus:border-black/20 focus:ring-1 focus:ring-black/20 transition-all"

                            />
                        </div>

                        {/* Message */}
                        <div>
                            <textarea
                                placeholder="Message"
                                rows="6"
                                className="w-full bg-white rounded-2xl border border-gray-200 px-6 py-4 text-gray-900 placeholder-gray-400 shadow-inner focus:outline-none focus:border-black/20 focus:ring-1 focus:ring-black/20 transition-all h-32 resize-none"

                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button className="group w-full bg-[#ccfc0a] text-black rounded-full py-4 font-semibold text-lg flex items-center justify-center gap-2 hover:bg-[#b3de09] shadow-[0_0_20px_rgba(204,252,10,0.4)] transition-all duration-300">

                                <span>Send Message</span>
                                <svg className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" transform="rotate(-45 12 12)" />
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Column: Abstract Visual - Replaced by Black Metallic Logo */}
                <div className="relative flex justify-center items-center h-full min-h-[360px] md:min-h-[500px]">
                    <div className="w-full max-w-md lg:max-w-lg">
                        <MetallicLogo variant="black" />
                    </div>
                </div>

            </div>

            <style>{`
@keyframes flow {
    0%, 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
    34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
    67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
}
`}</style>
        </SectionWrapper>
    );
};

export default ContactForm;
