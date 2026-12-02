import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onNavigate, currentPage = 'home' }) => {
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

    const handleLinkClick = (e, href) => {
        if (!onNavigate) return;
        if (currentPage === 'projects') {
            e.preventDefault();
            if (href === '#projects') {
                onNavigate('/projects');
            } else {
                onNavigate('/', href);
            }
        }
    };

    const handleLogoClick = (e) => {
        if (!onNavigate) return;
        e.preventDefault();
        onNavigate('/');
    };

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
                            <a href="/" onClick={handleLogoClick} className="flex items-center gap-2.5 group/logo hover:opacity-100 opacity-90 transition-opacity">
                                <div className="relative flex items-center justify-center">
                                    <div className="absolute inset-0 bg-[#ccfc0a]/25 blur-sm rounded-full opacity-0 group-hover/logo:opacity-100 transition-opacity"></div>
                                    <img src="/odd-machine-logo.svg" alt="ODD MACHINE" className="w-10 h-8 object-contain relative z-10" />
                                </div>
                                <span className="text-white font-syne font-bold text-lg tracking-wide">ODD MACHINE</span>
                            </a>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-1">
                            {navLinks.map((item) => {
                                const isActiveProject = currentPage === 'projects' && item.href === '#projects';
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        onClick={(e) => handleLinkClick(e, item.href)}
                                        className={`px-5 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                                            isActiveProject
                                                ? 'text-[#ccfc0a] bg-white/10'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        {item.name}
                                    </a>
                                );
                            })}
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
                            {navLinks.map((item) => {
                                const isActiveProject = currentPage === 'projects' && item.href === '#projects';
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={`block px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                                            isActiveProject
                                                ? 'text-[#ccfc0a] bg-white/10'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }`}
                                        onClick={(e) => {
                                            setIsOpen(false);
                                            handleLinkClick(e, item.href);
                                        }}
                                    >
                                        {item.name}
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
