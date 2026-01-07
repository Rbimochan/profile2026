
import React from 'react';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-24 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <div className="bg-gradient-to-br from-[#111] to-[#0d0d0d] rounded-[3rem] border border-white/10 overflow-hidden relative">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 blur-[100px] pointer-events-none"></div>

                    <div className="p-12 md:p-20 flex flex-col lg:flex-row gap-16 items-start relative z-10">
                        <div className="lg:w-1/2">
                            <h2 className="text-5xl md:text-6xl font-bold mb-8 font-serif italic">Let's craft something <span className="text-white/80">exceptional</span> together.</h2>
                            <p className="text-xl text-white/60 mb-12">Whether you have a project in mind or just want to say hi, my inbox is always open.</p>

                            <div className="space-y-6">
                                <a href="mailto:aibimochan@gmail.com" className="flex items-center space-x-4 group">
                                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-white/10 transition-colors">
                                        <i className="ri-mail-line text-xl"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm text-white/40 font-bold uppercase tracking-widest">Email me</p>
                                        <p className="text-lg font-medium group-hover:text-white transition-colors">aibimochan@gmail.com</p>
                                    </div>
                                </a>
                                <div className="flex items-center space-x-4 group">
                                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                                        <i className="ri-map-pin-line text-xl"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm text-white/40 font-bold uppercase tracking-widest">Current Location</p>
                                        <p className="text-lg font-medium">Kathmandu, Nepal</p>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="pt-8 border-t border-white/10">
                                    <p className="text-sm text-white/40 font-bold uppercase tracking-widest mb-4">Connect with me</p>
                                    <div className="flex items-center space-x-3">
                                        <a
                                            href="https://github.com/Rbimochan/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative"
                                            aria-label="GitHub"
                                        >
                                            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-lg text-white/40 hover:text-white hover:bg-white/10 transition-all transform hover:scale-110">
                                                <i className="ri-github-line"></i>
                                            </div>
                                        </a>
                                        <a
                                            href="https://www.linkedin.com/in/bimochan-raj-kunwar-605531320/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative"
                                            aria-label="LinkedIn"
                                        >
                                            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-lg text-white/40 hover:text-white hover:bg-white/10 transition-all transform hover:scale-110">
                                                <i className="ri-linkedin-line"></i>
                                            </div>
                                        </a>
                                        <a
                                            href="https://scholar.google.com/citations?user=NbPziTcAAAAJ&hl=en"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative"
                                            aria-label="Google Scholar"
                                        >
                                            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-lg text-white/40 hover:text-white hover:bg-white/10 transition-all transform hover:scale-110">
                                                <i className="ri-graduation-cap-line"></i>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 w-full">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Name</label>
                                        <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Email</label>
                                        <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Message</label>
                                    <textarea rows={5} placeholder="Tell me about your project..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition-all resize-none"></textarea>
                                </div>
                                <button type="submit" className="w-full py-5 bg-white hover:bg-white/90 text-black font-bold rounded-2xl transition-all flex items-center justify-center space-x-2 shadow-lg shadow-white/20 group">
                                    <span>Send Message</span>
                                    <i className="ri-send-plane-fill group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
