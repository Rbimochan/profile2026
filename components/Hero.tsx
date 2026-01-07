
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ delay: 0.3 });

        // Animate title with stagger effect
        if (titleRef.current) {
            const titleChars = titleRef.current.querySelectorAll('.char');
            tl.fromTo(titleChars,
                { opacity: 0, y: 80 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    stagger: 0.03,
                    ease: "power4.out"
                }
            );
        }

        // Animate subtitle
        tl.fromTo(subtitleRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
            "-=0.6"
        );

        // Animate CTA
        tl.fromTo(ctaRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
            "-=0.4"
        );

        // Parallax effect on scroll
        const handleScroll = () => {
            if (heroRef.current) {
                const scrolled = window.scrollY;
                gsap.to(heroRef.current, {
                    y: scrolled * 0.5,
                    opacity: 1 - scrolled / 800,
                    duration: 0.3
                });
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Split text into characters for animation
    const splitText = (text: string) => {
        return text.split('').map((char, index) => (
            <span key={index} className="char inline-block">
                {char === ' ' ? '\u00A0' : char}
            </span>
        ));
    };

    return (
        <div ref={heroRef} className="relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a]">
            {/* Subtle grid background */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
                `,
                backgroundSize: '100px 100px'
            }}></div>

            <div className="container-custom relative z-10 text-center px-6">
                {/* Main Title */}
                <h1
                    ref={titleRef}
                    className="text-display text-[clamp(3rem,12vw,10rem)] font-bold mb-8 leading-[0.9] text-white"
                >
                    <div className="mb-4">
                        {splitText('BIMOCHAN')}
                    </div>
                    <div>
                        {splitText('RAJ KUNWAR')}
                    </div>
                </h1>

                {/* Subtitle */}
                <p
                    ref={subtitleRef}
                    className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto mb-12 leading-relaxed font-light tracking-wide"
                >
                    AI Systems Engineer · Machine Learning Practitioner · Research-Oriented Builder · Data Scientist{' '}
                    <span className="text-white/70 italic">· Upcoming PhD Candidate</span>
                </p>

                {/* Philosophical Quote - Max Milkin Style */}
                <div className="mb-16 opacity-60">
                    <p className="text-sm text-white/40 uppercase tracking-[0.2em] font-light">
                        "Code is poetry in motion"
                    </p>
                </div>

                {/* CTA Buttons */}
                <div ref={ctaRef} className="flex flex-wrap gap-6 justify-center items-center">
                    <a
                        href="#projects"
                        className="magnetic-btn group relative px-12 py-5 bg-white text-black font-medium text-sm uppercase tracking-[0.2em] overflow-hidden transition-all duration-500 hover:tracking-[0.3em]"
                    >
                        <span className="relative z-10">View Work</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    </a>

                    <a
                        href="#contact"
                        className="magnetic-btn hover-underline text-white/70 hover:text-white font-medium text-sm uppercase tracking-[0.2em] transition-all duration-300"
                    >
                        Get in Touch
                    </a>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-10 w-1 h-32 bg-gradient-to-b from-white/10 to-transparent parallax-slow"></div>
            <div className="absolute bottom-1/4 right-10 w-1 h-32 bg-gradient-to-t from-white/10 to-transparent parallax-slow"></div>
        </div>
    );
};

export default Hero;
