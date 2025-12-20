import React from 'react';

const ContactForm = () => {
    return (
        <section className="bg-gradient-to-b from-white via-white via-30% to-black py-24 px-6 md:px-12 relative overflow-hidden" id="contact">



            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">


                {/* Left Column: Form */}
                <div className="relative z-10">
                    <div className="col-span-1">
                        <h2 className="text-5xl md:text-7xl font-display text-black mb-6 tracking-tight">
                            Let's start a <br />
                            <span className="text-gray-400 italic">Project</span> together
                        </h2>
                        <p className="text-gray-600 mb-12 text-lg max-w-md leading-relaxed">
                            <span className="text-red-500 mr-2">*</span>
                            Whether you have a question, or want to discuss a potential project, our team at AIXOR is here to help. Please fill out the form below!!!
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
                            <button className="group w-full bg-[#6366f1] text-white rounded-full py-4 font-medium text-lg flex items-center justify-center gap-2 hover:bg-[#4f46e5] shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300">

                                <span>Send Message</span>
                                <svg className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" transform="rotate(-45 12 12)" />
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Column: Abstract Visual */}
                <div className="relative flex justify-center items-center h-full min-h-[500px]">
                    {/* Abstract "Blob" simulation using border-radius and shadows */}
                    <div className="relative w-[80%] aspect-square">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-black rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-[flow_10s_ease-in-out_infinite] blur-sm shadow-[inset_-20px_-20px_50px_rgba(255,255,255,0.05),inset_20px_20px_50px_rgba(0,0,0,1)] ring-1 ring-white/5"></div>

                        {/* Inner highlights for "3D" feel */}
                        <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] bg-white/5 rounded-full blur-2xl opacity-60"></div>
                        <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-black/80 rounded-full blur-xl"></div>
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
        </section>
    );
};

export default ContactForm;
