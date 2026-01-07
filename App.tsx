
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Personalities from './components/Personalities';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TransitionGate from './components/TransitionGate';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
    const mainRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const scrollProgressRef = useRef<HTMLDivElement>(null);
    const lenisRef = useRef<Lenis | null>(null);

    // Custom Cursor Effect
    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: 'power2.out'
            });
        };

        const handleMouseEnter = () => {
            cursor?.classList.add('hover');
        };

        const handleMouseLeave = () => {
            cursor?.classList.remove('hover');
        };

        window.addEventListener('mousemove', moveCursor);

        // Add hover effect to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .magnetic-btn');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, []);

    // Lenis Smooth Scroll
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        });

        lenisRef.current = lenis;

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Scroll Progress Indicator
        lenis.on('scroll', ({ scroll, limit }: any) => {
            const progress = scroll / limit;
            if (scrollProgressRef.current) {
                gsap.to(scrollProgressRef.current, {
                    scaleX: progress,
                    duration: 0.1,
                    ease: 'none'
                });
            }
        });

        return () => {
            lenis.destroy();
        };
    }, []);

    // GSAP Animations
    useEffect(() => {
        const timer = setTimeout(() => {
            const panels = gsap.utils.toArray(".panel");

            // Layered Pinning Implementation
            panels.forEach((panel: any, i) => {
                ScrollTrigger.create({
                    trigger: panel,
                    start: "top top",
                    pin: true,
                    pinSpacing: false,
                    onRefresh: (self) => {
                        panel.style.zIndex = i + 1;
                    }
                });

                // Receding effect for covered panels
                if (i < panels.length - 1) {
                    gsap.to(panel, {
                        opacity: 0.2,
                        scale: 0.9,
                        filter: "blur(10px)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: panels[i + 1],
                            start: "top bottom",
                            end: "top top",
                            scrub: true
                        }
                    });
                }
            });

            // Text reveal animations
            const revealTexts = document.querySelectorAll('.reveal-text');
            revealTexts.forEach((text) => {
                const chars = text.querySelectorAll('span');
                if (chars.length > 0) {
                    gsap.fromTo(Array.from(chars),
                        { opacity: 0, y: 100 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            stagger: 0.02,
                            ease: 'power3.out',
                            scrollTrigger: {
                                trigger: text as HTMLElement,
                                start: 'top 80%',
                                toggleActions: 'play none none reverse'
                            }
                        }
                    );
                }
            });

            // Parallax effects
            const parallaxSlow = document.querySelectorAll('.parallax-slow');
            parallaxSlow.forEach((el) => {
                gsap.to(el as HTMLElement, {
                    y: -100,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: el as HTMLElement,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            });

            const parallaxMedium = document.querySelectorAll('.parallax-medium');
            parallaxMedium.forEach((el) => {
                gsap.to(el as HTMLElement, {
                    y: -200,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: el as HTMLElement,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            });

            const parallaxFast = document.querySelectorAll('.parallax-fast');
            parallaxFast.forEach((el) => {
                gsap.to(el as HTMLElement, {
                    y: -300,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: el as HTMLElement,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            });

            // Fade in content
            gsap.fromTo(contentRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 1.5, ease: "power2.inOut" }
            );
        }, 100);

        return () => {
            clearTimeout(timer);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={mainRef} className="bg-[#0a0a0a] min-h-screen text-white selection:bg-white/20 overflow-x-hidden">
            {/* Custom Cursor */}
            <div ref={cursorRef} className="custom-cursor" />

            {/* Grain Overlay */}
            <div className="grain-overlay" />

            {/* Scroll Progress */}
            <div
                ref={scrollProgressRef}
                className="scroll-indicator"
                style={{ transformOrigin: 'left', scaleX: 0 }}
            />

            <div ref={contentRef}>
                <Navbar />
                <main>
                    <section id="hero-panel" className="panel">
                        <Hero />
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-40">
                            <span className="text-[10px] uppercase tracking-[0.4em] mb-2">Scroll</span>
                            <i className="ri-arrow-down-s-line text-2xl"></i>
                        </div>
                    </section>

                    <section id="gate-panel" className="panel">
                        <TransitionGate />
                    </section>

                    <section id="about-panel" className="panel">
                        <About />
                    </section>

                    <section id="personalities-panel" className="panel">
                        <Personalities />
                    </section>

                    <section id="projects-panel" className="panel">
                        <Projects />
                    </section>

                    <section id="blog-panel" className="panel">
                        <Blog />
                    </section>

                    <section id="skills-panel" className="panel">
                        <Skills />
                    </section>

                    <section id="contact-panel" className="panel">
                        <div className="w-full">
                            <Contact />
                            <Footer />
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default App;
