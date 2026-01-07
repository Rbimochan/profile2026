
import React, { useState, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { PERSONALITIES } from '../constants';

gsap.registerPlugin(Flip);

const Personalities: React.FC = () => {
    const [items, setItems] = useState(() => [
        { ...PERSONALITIES[0], uuid: Math.random() },
        { ...PERSONALITIES[1], uuid: Math.random() },
        { ...PERSONALITIES[2], uuid: Math.random() },
        { ...PERSONALITIES[0], uuid: Math.random() + 1 },
        { ...PERSONALITIES[1], uuid: Math.random() + 1 },
    ]);

    const cycleItems = (e: React.MouseEvent) => {
        e.stopPropagation();
        const state = Flip.getState(".item");

        setItems(prev => {
            const next = [...prev];
            const last = next.pop();
            if (last) next.unshift({ ...last, uuid: Math.random() + Math.random() });
            return next;
        });
    };

    useLayoutEffect(() => {
        const state = Flip.getState(".item");

        Flip.from(state, {
            targets: ".item",
            ease: "sine.inOut",
            absolute: true,
            duration: 0.6,
            onEnter: (elements) => {
                return gsap.from(elements, {
                    duration: 0.4,
                    yPercent: 20,
                    opacity: 0,
                    ease: "expo.out"
                });
            },
            onLeave: (elements) => {
                return gsap.to(elements, {
                    duration: 0.4,
                    yPercent: 5,
                    xPercent: -5,
                    transformOrigin: "bottom left",
                    opacity: 0,
                    ease: "expo.out"
                });
            }
        });
    }, [items]);

    const activeItem = items[items.length - 1];

    return (
        <div id="personalities" className="w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.02] uppercase pointer-events-none select-none whitespace-nowrap">
                {activeItem.title.split(' ')[0]}
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 flex items-center justify-center space-x-4">
                        <span className="text-white/60">02.</span>
                        <span>Expertise Stack</span>
                    </h2>
                    <p className="text-white/40 max-w-md mx-auto italic">Click the stack to cycle.</p>
                </div>

                <div className="slider-container" onClick={cycleItems}>
                    <div className="slider">
                        {items.map((item, idx) => (
                            <div
                                key={item.uuid}
                                className={`item item-${idx + 1} group`}
                                data-flip-id={item.id}
                            >
                                <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-black">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                                    <div className={`absolute inset-0 p-8 flex flex-col justify-end transition-opacity duration-500 ${idx === items.length - 1 ? 'opacity-100' : 'opacity-0'}`}>
                                        <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.4em] mb-2">{item.subtitle}</span>
                                        <h3 className="text-2xl font-bold">{item.title}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 text-center max-w-xl">
                    <p className="text-white/60 leading-relaxed text-lg italic italic">
                        "{activeItem.description}"
                    </p>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .slider-container {
                    position: relative;
                    width: 280px;
                    height: 400px;
                    cursor: pointer;
                }
                .slider {
                    position: absolute;
                    width: 280px;
                    height: 400px;
                    perspective: 1000px;
                    top: 0;
                    left: 50%;
                    transform: translateX(-50%);
                }
                .item {
                    position: absolute;
                    width: 280px;
                    height: 400px;
                }
                .item:nth-child(5) { left: 0; top: 0; z-index: 5; }
                .item:nth-child(4) { left: 15px; top: -15px; z-index: 4; opacity: 0.8; }
                .item:nth-child(3) { left: 30px; top: -30px; z-index: 3; opacity: 0.6; }
                .item:nth-child(2) { left: 45px; top: -45px; z-index: 2; opacity: 0.4; }
                .item:nth-child(1) { left: 60px; top: -60px; z-index: 1; opacity: 0.2; }
            `}} />
        </div>
    );
};

export default Personalities;
