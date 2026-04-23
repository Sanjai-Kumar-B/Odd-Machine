import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutUs from './components/AboutUs';
import WhyChooseMe from './components/WhyChooseMe';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import LogoMarquee from './components/LogoMarquee';
import PhilosophySection from './components/PhilosophySection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import Testimonials from './components/Testimonials';


import FAQSection from './components/FAQSection';
import TeamSection from './components/TeamSection';







const HomePage = () => {
    return (
        <div className="bg-black min-h-screen text-white font-sans selection:bg-white/20">
            <Navbar />

            <HeroSection />

            <LogoMarquee />

            <PhilosophySection />

            <ServicesSection />

            <ProjectsSection />


            <AboutUs />



            <WhyChooseMe />

            <Testimonials />

            {/* <TeamSection /> */}

            <FAQSection />


            <ContactForm />



            <Footer />

        </div>
    );
};

export default HomePage;
