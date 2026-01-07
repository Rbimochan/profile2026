
import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { PROJECTS } from '../constants';
import { RoleCategory } from '../types';

const Projects: React.FC = () => {
    const [filter, setFilter] = useState<RoleCategory | 'ALL'>('ALL');
    const [hoveredProject, setHoveredProject] = useState<number | null>(null);
    const imagePreviewRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const filteredProjects = filter === 'ALL'
        ? PROJECTS
        : PROJECTS.filter(p => p.category === filter);

    const filterOptions: { label: string, value: RoleCategory | 'ALL' }[] = [
        { label: 'All Works', value: 'ALL' },
        { label: 'Data Science', value: 'ML_DATA_SCIENCE' },
        { label: 'Machine Learning', value: 'MACHINE_LEARNING' },
        { label: 'Research', value: 'RESEARCH_ENGINEER' },
        { label: 'AI Systems', value: 'AI_SYSTEM_ENGINEER' },
    ];

    // Cursor-following image preview effect
    useEffect(() => {
        if (!containerRef.current || !imagePreviewRef.current) return;

        const handleMouseMove = (e: MouseEvent) => {
            if (hoveredProject !== null && imagePreviewRef.current) {
                gsap.to(imagePreviewRef.current, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 0.6,
                    ease: 'power3.out'
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [hoveredProject]);

    const handleProjectHover = (projectId: number | null) => {
        setHoveredProject(projectId);

        if (imagePreviewRef.current) {
            if (projectId !== null) {
                gsap.to(imagePreviewRef.current, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            } else {
                gsap.to(imagePreviewRef.current, {
                    opacity: 0,
                    scale: 0.8,
                    duration: 0.3,
                    ease: 'power2.in'
                });
            }
        }
    };

    const currentProject = filteredProjects.find(p => p.id === hoveredProject);

    return (
        <div id="work" className="w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] overflow-y-auto py-24">
            {/* Cursor-following Image Preview */}
            <div
                ref={imagePreviewRef}
                className="project-image-reveal fixed pointer-events-none z-50"
                style={{
                    opacity: 0,
                    transform: 'translate(-50%, -50%)',
                    willChange: 'transform'
                }}
            >
                {currentProject && (
                    <img
                        src={currentProject.image}
                        alt={currentProject.title}
                        className="w-full h-full object-cover rounded-lg"
                    />
                )}
            </div>

            <div ref={containerRef} className="container-custom">
                {/* Header */}
                <div className="mb-20">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-caps text-[10px] text-white/40 tracking-[0.3em]">
                            Selected Works
                        </span>
                        <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>
                    </div>

                    <h2 className="text-display text-[clamp(2.5rem,8vw,6rem)] font-bold mb-8 leading-[0.9]">
                        Projects
                    </h2>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap gap-4">
                        {filterOptions.map(opt => (
                            <button
                                key={opt.value}
                                onClick={() => setFilter(opt.value)}
                                className={`magnetic-btn px-6 py-3 text-sm uppercase tracking-[0.15em] transition-all duration-300 ${filter === opt.value
                                    ? 'bg-white text-black'
                                    : 'bg-transparent text-white/50 border border-white/10 hover:text-white hover:border-white/30'
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects List - Max Milkin Style */}
                <div className="space-y-1">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            onMouseEnter={() => handleProjectHover(project.id)}
                            onMouseLeave={() => handleProjectHover(null)}
                            className="group border-t border-white/5 py-8 cursor-pointer transition-all duration-300 hover:bg-white/[0.02]"
                        >
                            <div className="flex items-center justify-between gap-8">
                                {/* Project Number */}
                                <div className="text-white/20 text-sm font-mono w-12">
                                    {String(index + 1).padStart(2, '0')}
                                </div>

                                {/* Project Title */}
                                <div className="flex-1">
                                    <h3 className="text-2xl md:text-4xl font-bold group-hover:translate-x-4 transition-transform duration-500">
                                        {project.title}
                                    </h3>
                                </div>

                                {/* Category Badge */}
                                <div className="hidden md:block">
                                    <span className="text-caps text-[9px] text-white/30 tracking-[0.2em] px-4 py-2 border border-white/5 rounded-full">
                                        {project.category.replace(/_/g, ' ')}
                                    </span>
                                </div>

                                {/* Arrow Icon */}
                                <div className="text-white/30 group-hover:text-white group-hover:translate-x-2 transition-all duration-300">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>

                            {/* Project Description - Revealed on Hover */}
                            <div className="overflow-hidden max-h-0 group-hover:max-h-20 transition-all duration-500">
                                <p className="text-white/40 text-sm mt-4 ml-20 max-w-2xl leading-relaxed">
                                    {project.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Divider */}
                <div className="mt-8 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            </div>
        </div>
    );
};

export default Projects;
