
import React from 'react';
import { motion } from 'framer-motion';
// Explicitly importing the logo ensures the public asset is correctly resolved in all build environments
const logoSvg = '/odd-machine-emblem.svg';

const MetallicLogo = ({ variant = 'default', src = logoSvg }) => {

    // Gradient definitions
    const gradients = {
        // High-Gloss White/Silver: Bright, shiny, visible on black background
        default: `linear-gradient(
            110deg, 
            #333333 0%,     /* Dark Grey Shadow */
            #b0b0b0 20%,    /* Silver */
            #ffffff 25%,    /* Pure White Highlight */
            #b0b0b0 30%,    /* Silver */
            #333333 45%,    /* Dark Grey Shadow */
            #1a1a1a 50%,    /* Deep Shadow */
            #333333 65%,    /* Dark Grey Shadow */
            #b0b0b0 75%,    /* Silver */
            #ffffff 80%,    /* Pure White Highlight */
            #b0b0b0 85%,    /* Silver */
            #333333 100%    /* Dark Grey Shadow */
        )`,
        // High-Gloss Black: Deep, obsidian-like with sharp highlights
        black: `linear-gradient(
            110deg, 
            #000000 0%,     /* Pitch Black */
            #1a1a1a 10%,    /* Soft Black */
            #333333 20%,    /* Dark Grey */
            #999999 25%,    /* Sharp Chrome Highlight */
            #333333 30%,    /* Dark Grey */
            #1a1a1a 45%,    /* Soft Black */
            #000000 50%,    /* Pitch Black */
            #1a1a1a 65%,    /* Soft Black */
            #333333 75%,    /* Dark Grey */
            #999999 80%,    /* Sharp Chrome Highlight */
            #333333 85%,    /* Dark Grey */
            #000000 100%    /* Pitch Black */
        )`
    };

    const activeGradient = gradients[variant] || gradients.default;

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            {/* 
                Metallic Logo Mask Component
                The magic happens here: We use the SVG as a mask, and animate a gradient behind it.
            */}
            <div
                className="relative w-full aspect-[16/9]"
                style={{
                    maskImage: `url("${src}")`,
                    maskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    maskSize: 'contain',
                    WebkitMaskImage: `url("${src}")`,
                    WebkitMaskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    WebkitMaskSize: 'contain'
                }}
            >
                {/* 
                    The "Infinite Metallic Glow"
                    Refined for seamless looping and sharp "High Gloss" metallic finish.
                    Structure: We repeat the gradient pattern twice within the 200% width.
                    Animation: Slide from 0% to -50% to create an infinite seamless loop.
                    
                    Speed: Tuned to 3s for a faster, more noticeable "glint".
                */}
                <motion.div
                    className="absolute inset-0 w-[200%] h-full"
                    style={{
                        background: activeGradient
                    }}
                    animate={{
                        x: ["0%", "-50%"]
                    }}
                    transition={{
                        duration: 3,
                        ease: "linear",
                        repeat: Infinity
                    }}
                />
            </div>
        </div>
    );
};

export default MetallicLogo;
