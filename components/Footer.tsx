
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: 'ri-github-line', link: 'https://github.com/Rbimochan/', label: 'GitHub' },
        { icon: 'ri-linkedin-line', link: 'https://www.linkedin.com/in/bimochan-raj-kunwar-605531320/', label: 'LinkedIn' },
        { icon: 'ri-graduation-cap-line', link: 'https://scholar.google.com/citations?user=NbPziTcAAAAJ&hl=en', label: 'Google Scholar' }
    ];

    return (
        <footer className="py-12 bg-[#0a0a0a] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <p className="text-sm text-white/40 mb-2">Designed and Developed by</p>
                        <p className="text-lg font-bold tracking-tight">Bimochan Raj Kunwar</p>
                    </div>

                    <div className="flex items-center space-x-4">
                        {socialLinks.map((social, idx) => (
                            <a
                                key={idx}
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative"
                                aria-label={social.label}
                            >
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-xl text-white/40 hover:text-white hover:bg-white/10 transition-all transform hover:scale-110 hover:rotate-6">
                                    <i className={social.icon}></i>
                                </div>
                                {/* Tooltip */}
                                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-xs px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-medium">
                                    {social.label}
                                </span>
                            </a>
                        ))}
                    </div>

                    <div className="text-center md:text-right">
                        <p className="text-sm text-white/20">&copy; {currentYear} All Rights Reserved.</p>
                        <p className="text-[10px] text-white/10 uppercase tracking-[0.3em] font-bold mt-1 italic">Made with Passion in Nepal</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
