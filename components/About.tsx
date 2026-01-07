
import React from 'react';

const About: React.FC = () => {
    return (
        <div id="about" className="w-full h-full flex items-center bg-[#0d0d0d]">
            <div className="container mx-auto px-6 py-20">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="md:w-1/2">
                        <h2 className="text-4xl font-bold mb-8 flex items-center space-x-4 text-white">
                            <span className="text-white/60">01.</span>
                            <span>The Journey</span>
                        </h2>
                        <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                            <p>
                                Hello! My name is <span className="text-white font-medium italic">Bimochan</span>, and I enjoy creating things that live on the internet. My interest in web development started back in 2012 when I decided to try editing custom Tumblr themes.
                            </p>
                            <p>
                                Fast-forward to today, and I’ve had the privilege of working at an advertising agency, a start-up, and a huge corporation. My focus is building inclusive products and digital experiences.
                            </p>
                        </div>
                    </div>
                    <div className="md:w-1/2 grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-12">
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-2">10+</h3>
                                <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Years Experience</p>
                            </div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-2">50+</h3>
                                <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Projects Built</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-2">15k</h3>
                                <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Subscribers</p>
                            </div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-2">300+</h3>
                                <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Commits/Month</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
