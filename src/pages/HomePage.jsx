import React from 'react';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/sections/HeroSection';
import AboutUs from '../components/sections/AboutUs';
import WhyChooseMe from '../components/sections/WhyChooseMe';
import ContactForm from '../components/sections/ContactForm';
import Footer from '../components/layout/Footer';
import LogoMarquee from '../components/sections/LogoMarquee';
import PhilosophySection from '../components/sections/PhilosophySection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ServicesSection from '../components/sections/ServicesSection';
import Testimonials from '../components/sections/Testimonials';


import FAQSection from '../components/sections/FAQSection';
import TeamSection from '../components/sections/TeamSection';







const HomePage = ({ onNavigate }) => {
    return (
        <div className="bg-black min-h-screen text-white font-sans selection:bg-[#ccfc0a] selection:text-black">
            <Navbar onNavigate={onNavigate} currentPage="home" />

            <HeroSection />

            <LogoMarquee />

            <PhilosophySection />

            <ServicesSection />

            <ProjectsSection onViewAll={(path) => onNavigate && onNavigate(path)} />


            <AboutUs />



            <WhyChooseMe />

            <Testimonials />

            {/* <TeamSection /> */}

            <FAQSection />


            <ContactForm />



            <Footer onNavigate={onNavigate} />

        </div>
    );
};

export default HomePage;
