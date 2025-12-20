import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
    {
        question: "What types of processes can you automate?",
        answer: "We specialize in automating repetitive workflows across operations, marketing, sales, and customer support using AI and custom logic. Our solutions are tailored to scale with your business."
    },
    {
        question: "Do I need technical knowledge to use your service?",
        answer: "Not at all. We build user-friendly interfaces and handle all the technical complexity. We provide comprehensive training and documentation so your team can hit the ground running."
    },
    {
        question: "Can you integrate with our existing tools?",
        answer: "Yes, we integrate with most popular software ecosystems including Slack, HubSpot, Salesforce, Notion, and custom APIs. Seamless connectivity is a core part of our architecture."
    },
    {
        question: "How long does implementation take?",
        answer: "Timeline depends on scope. Simple automations can be live in a week, while complex enterprise systems typically take 4-8 weeks. We prioritize iterative delivery so you see value quickly."
    },
    {
        question: "Is your AI secure and compliant?",
        answer: "Security is our top priority. We adhere to industry standards for data protection and privacy. All integrations are built with secure authentication and encrypted data transmission."
    }
];

const FAQItem = ({ item, isOpen, onClick }) => {
    return (
        <div className={`border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-gray-50' : 'bg-transparent hover:bg-gray-50'}`}>

            <button
                onClick={onClick}
                className="w-full flex items-center justify-between p-6 text-left group focus:outline-none"
            >
                <span className={`font-medium text-lg pr-8 transition-colors duration-300 ${isOpen ? 'text-black' : 'text-gray-600 group-hover:text-black'}`}>
                    {item.question}
                </span>
                <div className={`shrink-0 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-black' : 'group-hover:text-black'}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7 7" />
                    </svg>
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed">
                            {item.answer}
                        </div>
                    </motion.div>

                )}
            </AnimatePresence>
        </div >
    );
};

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleIndex = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="bg-white py-24 px-6 md:px-12 border-b border-gray-200 relative">
            {/* Noise Texture - Inverted */}
            <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none z-10"></div>

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-xs font-medium text-gray-600 uppercase tracking-wider mb-6">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                        FAQ's
                    </div>
                    <h2 className="text-4xl md:text-5xl font-display text-black mb-4">
                        Frequently Asked <span className="text-gray-400 italic">Questions</span>
                    </h2>
                    <p className="text-gray-500">

                        Find quick answers to the most common support questions
                    </p>
                </div>

                {/* 2-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left: Support Card */}
                    <div className="lg:col-span-4 bg-gray-50 border border-gray-200 rounded-3xl p-8 text-center sticky top-24">
                        <div className="w-12 h-12 mx-auto bg-white rounded-xl flex items-center justify-center mb-6 border border-gray-100 text-black shadow-sm">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium text-black mb-2">Still Have Questions?</h3>
                        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                            Still have questions? Feel free to get in touch with us today!
                        </p>
                        <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-black border border-transparent rounded-xl text-white text-sm font-medium hover:bg-[#6366f1] hover:border-[#6366f1] transition-all duration-300">


                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Ask A Question
                        </button>
                    </div>

                    {/* Right: Accordion */}
                    <div className="lg:col-span-8 flex flex-col gap-4">
                        {faqs.map((item, index) => (
                            <FAQItem
                                key={index}
                                item={item}
                                isOpen={openIndex === index}
                                onClick={() => toggleIndex(index)}
                            />
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default FAQSection;
