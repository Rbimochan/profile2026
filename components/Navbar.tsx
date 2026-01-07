
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: 'About', href: '#about' },
        { label: 'Works', href: '#work' },
        { label: 'Expertise', href: '#skills' },
        { label: 'Contact', href: '#contact' }
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
                ? 'bg-[#0a0a0a]/90 backdrop-blur-xl py-4 border-b border-white/5'
                : 'bg-transparent py-8'
            }`}>
            <div className="container-custom flex justify-between items-center">
                {/* Logo */}
                <a
                    href="#"
                    className="text-caps text-sm tracking-[0.2em] hover-underline transition-all duration-300"
                >
                    Bimochan Raj Kunwar
                </a>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-12">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="magnetic-btn text-sm text-white/60 hover:text-white uppercase tracking-[0.15em] transition-all duration-300 relative group"
                        >
                            {item.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </div>

                {/* Menu Icon */}
                <button className="magnetic-btn text-white/60 hover:text-white transition-colors duration-300">
                    <div className="flex flex-col gap-1.5 w-6">
                        <div className="h-[1px] bg-current transition-all duration-300"></div>
                        <div className="h-[1px] bg-current transition-all duration-300"></div>
                    </div>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
