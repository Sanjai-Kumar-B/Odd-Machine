import React from 'react';
import { motion } from 'framer-motion';

import flutterLogo from '../../assets/logos/flutter.svg';
import reactLogo from '../../assets/logos/react.svg';
import angularLogo from '../../assets/logos/angular.svg';
import javaLogo from '../../assets/logos/java.svg';
import pythonLogo from '../../assets/logos/python.svg';
import nodejsLogo from '../../assets/logos/nodejs.svg';
import typescriptLogo from '../../assets/logos/typescript.svg';
import dockerLogo from '../../assets/logos/docker.svg';
import awsLogo from '../../assets/logos/aws.svg';
import figmaLogo from '../../assets/logos/figma.svg';
import mongodbLogo from '../../assets/logos/mongodb.svg';
import gitLogo from '../../assets/logos/git.svg';

const LogoMarquee = () => {
    const logos = [
        { name: 'Flutter', src: flutterLogo },
        { name: 'React', src: reactLogo },
        { name: 'Angular', src: angularLogo },
        { name: 'Java', src: javaLogo },
        { name: 'Python', src: pythonLogo },
        { name: 'Node.js', src: nodejsLogo },
        { name: 'TypeScript', src: typescriptLogo },
        { name: 'Docker', src: dockerLogo },
        { name: 'AWS', src: awsLogo },
        { name: 'Figma', src: figmaLogo },
        { name: 'MongoDB', src: mongodbLogo },
        { name: 'Git', src: gitLogo }
    ];

    return (
        <div className="w-full py-8 md:py-24 bg-black relative overflow-hidden">
            <div className="max-w-[100vw]">
                {/* Scrolling Track */}
                <motion.div
                    className="flex w-max"
                    animate={{ x: "-33.33%" }}
                    transition={{
                        duration: 25,
                        ease: "linear",
                        repeat: Infinity
                    }}
                >
                    {[...Array(3)].map((_, setIdx) => (
                        <div key={`set-${setIdx}`} className="flex gap-16 md:gap-32 px-8 md:px-16 shrink-0">
                            {logos.map((logo, idx) => (
                                <div key={`${setIdx}-${idx}`} className="flex items-center justify-center group w-32 md:w-40 shrink-0">
                                    <img
                                        src={logo.src}
                                        alt={`${logo.name} logo`}
                                        className="w-12 h-12 md:w-16 md:h-16 opacity-50 grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 object-contain"
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default LogoMarquee;
