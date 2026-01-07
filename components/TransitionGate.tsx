
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const TransitionGate: React.FC = () => {
    const pathRef = useRef<SVGPathElement>(null);
    const timeline = useRef<gsap.core.Timeline | null>(null);

    useEffect(() => {
        const start = "M 0 100 V 50 Q 50 0 100 50 V 100 z";
        const end = "M 0 100 V 0 Q 50 0 100 0 V 100 z";

        // Precise implementation of the user's snippet morph logic
        timeline.current = gsap.timeline()
            .to(pathRef.current, {
                attr: { d: start },
                duration: 0.8,
                ease: "power2.in"
            })
            .to(pathRef.current, {
                attr: { d: end },
                duration: 0.6,
                ease: "power2.out"
            })
            .reverse(); // Jumps to end and sets reversed: true

        return () => {
            if (timeline.current) timeline.current.kill();
        };
    }, []);

    const toggleTransition = () => {
        if (timeline.current) {
            // Replicates the user's document event listener logic: tl.reversed(!tl.reversed())
            const tl = timeline.current;
            tl.reversed(!tl.reversed());
        }
    };

    return (
        <div
            className="w-full h-full bg-[#0a0a0a] overflow-hidden cursor-pointer group relative flex items-center justify-center"
            onClick={toggleTransition}
        >
            <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/60 font-bold uppercase tracking-[0.5em] text-[10px] z-[50] pointer-events-none group-hover:text-white transition-colors bg-black/40 backdrop-blur-sm px-6 py-2 rounded-full border border-white/10">
                Click to morph
            </p>

            <div className="w-full h-full relative z-20 pointer-events-none">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="gate-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                            <stop offset="0.2" stopColor="rgb(255, 135, 9)" /> {/* Match snippet orange */}
                            <stop offset="0.7" stopColor="rgb(200, 200, 200)" /> {/* Changed to gray */}
                        </linearGradient>
                    </defs>
                    <path
                        ref={pathRef}
                        className="path"
                        stroke="url(#gate-grad)"
                        fill="url(#gate-grad)"
                        strokeWidth="2px"
                        vectorEffect="non-scaling-stroke"
                        d="M 0 100 V 100 Q 50 100 100 100 V 100 z"
                    />
                </svg>
            </div>

            {/* Background Layer Deco - Only visible when gate is "open" or morphing */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 space-y-4">
                <span className="text-white/20 uppercase tracking-[1em] text-xs">Section Transition</span>
                <h2 className="text-white/5 text-[15vw] font-serif italic select-none">Bimochan</h2>
            </div>
        </div>
    );
};

export default TransitionGate;
