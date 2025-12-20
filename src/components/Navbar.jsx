import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const navLinks = [
        { name: 'Services', href: '#services' },
        { name: 'Projects', href: '#projects' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <>
            <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
                {/* Main Pill Container with Gradient and Border */}
                <nav className="relative group">
                    {/* Gradient Border Glow Effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-white/10 to-white/5 rounded-full blur-[1px] opacity-0 group-hover:opacity-100 transition duration-500"></div>

                    <div className="relative bg-[#0a0a0a]/80 backdrop-blur-2xl px-2 py-2 flex items-center rounded-full shadow-2xl max-w-4xl w-full justify-between ring-1 ring-white/10">

                        {/* Logo */}
                        <div className="flex items-center pl-5 pr-8">
                            <a href="#" className="flex items-center gap-2.5 group/logo hover:opacity-100 opacity-90 transition-opacity">
                                <div className="relative flex items-center justify-center">
                                    <div className="absolute inset-0 bg-white/20 blur-sm rounded-full opacity-0 group-hover/logo:opacity-100 transition-opacity"></div>
                                    <svg className="w-5 h-5 text-white relative z-10" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                    </svg>
                                </div>
                                <span className="text-white font-syne font-bold text-lg tracking-wide">NXRA INSIGHTS</span>
                            </a>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-1">
                            {navLinks.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="px-5 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all duration-300 hover:bg-white/5 rounded-full"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>

                        {/* Mobile Toggle (CTA Removed) */}
                        <div className="flex items-center pl-4 pr-1.5 md:hidden">
                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="p-2 text-gray-400 hover:text-white focus:outline-none transition-colors"
                            >
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {isOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Dropdown (Separate Container) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="fixed top-28 left-4 right-4 z-40 md:hidden"
                    >
                        <div className="bg-[#0a0a0a]/95 backdrop-blur-2xl ring-1 ring-white/10 rounded-2xl p-4 shadow-2xl space-y-2">
                            {navLinks.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="block px-4 py-3 text-base font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
