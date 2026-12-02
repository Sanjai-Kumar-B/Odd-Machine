import React from 'react';
import { motion } from 'framer-motion';

const Footer = ({ onNavigate }) => {
    const companyLinks = [
        { label: 'About Us', href: '#services' },
        { label: 'Members', href: '#testimonials' },
        { label: 'Stories', href: '#projects' },
        { label: 'Projects', href: '/projects', isRoute: true },
    ];
    const socialLinks = ['Instagram', 'Twitter', 'Behance', 'Dribbble'];

    const handleCompanyClick = (e, item) => {
        if (!onNavigate) return;
        e.preventDefault();
        if (item.isRoute) {
            onNavigate(item.href);
        } else {
            onNavigate('/', item.href);
        }
    };

    const ArrowIcon = () => (
        <svg className="w-3 h-3 text-gray-500 group-hover:text-[#ccfc0a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
    );

    return (
        <footer className="relative bg-black text-white pt-16 md:pt-24 overflow-hidden">
            {/* Noise Texture */}
            <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none z-10 mix-blend-overlay"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">

                {/* Main 3-Column Content */}
                <div className="grid grid-cols-2 md:grid-cols-12 gap-y-12 gap-x-4 md:gap-8 mb-16 md:mb-32">

                    {/* Center: Contact & CTA (Mobile: Order 1, Full Width) */}
                    <div className="col-span-2 md:col-span-6 order-1 md:order-2 text-center flex flex-col items-center">
                        <h4 className="text-gray-500 text-sm font-medium tracking-widest mb-8 uppercase">Reach out to us</h4>

                        <div className="space-y-2 mb-12">
                            <a href="tel:+840123456789" className="block text-3xl md:text-4xl font-display font-light hover:text-gray-300 transition-colors">
                                (+91) 9442608026
                            </a>
                            <a href="mailto:oddmachine@gmail.com" className="block text-xl md:text-3xl font-display font-light text-gray-400 hover:text-[#ccfc0a] transition-colors">
                                oddmachine@gmail.com
                            </a>
                        </div>
                    </div>

                    {/* Right: Social Links (Mobile: Order 2, Left Side) */}
                    <div className="col-span-1 md:col-span-3 order-2 md:order-3 text-left md:text-right">
                        <h4 className="text-gray-500 text-sm font-medium tracking-widest mb-8 uppercase">Socials</h4>
                        <ul className="space-y-4 flex flex-col items-start md:items-end">
                            {socialLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="group flex items-center gap-2 text-sm font-medium text-white hover:text-gray-300 transition-colors uppercase flex-row md:flex-row-reverse">
                                        <ArrowIcon />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Left: Company Links (Mobile: Order 3, Right Side) */}
                    <div className="col-span-1 md:col-span-3 order-3 md:order-1 text-right md:text-left">
                        <h4 className="text-gray-500 text-sm font-medium tracking-widest mb-8 uppercase">Company</h4>
                        <ul className="space-y-4 flex flex-col items-end md:items-start">
                            {/* Note: changed items-start to items-end for mobile right alignment */}
                            {companyLinks.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        onClick={(e) => handleCompanyClick(e, item)}
                                        className="group flex items-center gap-2 text-sm font-medium text-white hover:text-gray-300 transition-colors uppercase flex-row-reverse md:flex-row"
                                    >
                                        {/* Note: reversed flex direction for mobile right alignment arrow */}
                                        <ArrowIcon />
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-white/10 text-xs text-gray-600 uppercase tracking-wider relative z-20 bg-black/50 backdrop-blur-sm">
                    <span>&copy; 2025 All Rights Reserved</span>
                    <span>Based in TN, India</span>
                </div>
            </div>

            {/* Massive Background Text */}
            <div className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-10 leading-none">
                <span className="block text-[14vw] font-bold tracking-tighter text-white/5 opacity-50 bg-gradient-to-b from-white/10 to-transparent bg-clip-text text-transparent whitespace-nowrap">
                    ODD MACHINE
                </span>
            </div>
        </footer>
    );
};

export default Footer;
