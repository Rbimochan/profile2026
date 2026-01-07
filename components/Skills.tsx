
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
    return (
        <div id="skills" className="w-full h-full flex items-center bg-[#0d0d0d]">
            <div className="container mx-auto px-6 py-12">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold mb-2">Technical Prowess</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {SKILLS.map((skillGroup) => (
                        <div key={skillGroup.category} className="space-y-4">
                            <h3 className="text-sm font-bold border-l-4 border-white/40 pl-3 py-0.5 italic text-white/80 uppercase tracking-widest">
                                {skillGroup.category}
                            </h3>
                            <div className="space-y-2">
                                {skillGroup.items.map((skill) => (
                                    <div
                                        key={skill}
                                        className="px-4 py-3 bg-white/5 rounded-lg border border-white/5 hover:border-white/30 transition-all flex justify-between items-center group"
                                    >
                                        <span className="text-xs font-medium text-white/60 group-hover:text-white">{skill}</span>
                                        <div className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-white"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
