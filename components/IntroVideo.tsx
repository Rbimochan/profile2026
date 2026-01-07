
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface IntroVideoProps {
    onComplete: () => void;
}

const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const [videoError, setVideoError] = useState(false);

    useEffect(() => {
        const tl = gsap.timeline();

        // Animation sequence
        tl.fromTo(containerRef.current, 
            { opacity: 0 }, 
            { opacity: 1, duration: 1.5, ease: "power2.inOut" }
        )
        .fromTo(textRef.current,
            { opacity: 0, y: 20, filter: 'blur(10px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 2, ease: "expo.out" },
            "-=0.5"
        )
        .to(containerRef.current, {
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut",
            delay: 2.5, // Total intro time ~5-6 seconds
            onComplete: onComplete
        });

        return () => {
            tl.kill();
        };
    }, [onComplete]);

    const handleVideoError = () => {
        setVideoError(true);
    };

    return (
        <div 
            ref={containerRef} 
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
        >
            {/* The "Blurred Layer" Video Background */}
            {!videoError && (
                <div className="absolute inset-0 w-full h-full scale-110">
                    <video
                        ref={videoRef}
                        className="w-full h-full object-cover opacity-60 transition-all duration-1000"
                        style={{ filter: 'blur(40px) brightness(0.6)' }}
                        autoPlay
                        muted
                        loop
                        playsInline
                        onError={handleVideoError}
                    >
                        <source src="https://media.vids.io/e090d8be1a19e5c669/41009180f681/BimochanRajKunwar_Intro.mp4" type="video/mp4" />
                        <source src="input_file_0.mp4" type="video/mp4" />
                    </video>
                    {/* Vignette effect for depth */}
                    <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black"></div>
                </div>
            )}

            {/* Premium Intro Typography */}
            <div ref={textRef} className="relative z-10 text-center px-6">
                <p className="text-pink-500 uppercase tracking-[0.5em] text-[10px] font-bold mb-4">Portfolio 2024</p>
                <h2 className="text-white font-serif italic text-4xl md:text-6xl lg:text-7xl tracking-tighter">
                    Bimochan Raj Kunwar
                </h2>
                <div className="mt-8 flex justify-center items-center space-x-4">
                    <div className="w-12 h-px bg-white/20"></div>
                    <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-medium">Software Engineer & Visionary</span>
                    <div className="w-12 h-px bg-white/20"></div>
                </div>
            </div>

            <button 
                onClick={() => gsap.to(containerRef.current, { opacity: 0, duration: 0.8, onComplete })}
                className="absolute bottom-10 text-white/20 hover:text-white/60 text-[10px] uppercase tracking-[0.4em] font-bold transition-all border-b border-white/5 hover:border-white/20 pb-1 z-20"
            >
                Skip Experience
            </button>
        </div>
    );
};

export default IntroVideo;
