
import React from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
    return (
        <section id="blog" className="py-24 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <h2 className="text-4xl font-bold mb-4 flex items-center space-x-4">
                            <span className="text-white/60">04.</span>
                            <span>Thinking & Insights</span>
                        </h2>
                        <p className="text-white/40 max-w-md">Exploring the frontiers of Artificial Intelligence and high-performance computing.</p>
                    </div>
                    <a href="#" className="group flex items-center space-x-2 text-sm font-bold tracking-widest uppercase text-white/60 hover:text-white transition-colors">
                        <span>Read all articles</span>
                        <i className="ri-arrow-right-line group-hover:translate-x-2 transition-transform"></i>
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BLOG_POSTS.map((post) => (
                        <article key={post.id} className="group relative bg-[#0d0d0d] rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-500 flex flex-col h-full">
                            <div className="relative aspect-video overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-[10px] font-bold text-white rounded-full uppercase tracking-widest">
                                        {post.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center space-x-4 text-[10px] text-white/30 font-bold uppercase tracking-[0.2em] mb-4">
                                    <span>{post.date}</span>
                                    <span className="w-1 h-1 rounded-full bg-white/30"></span>
                                    <span>{post.readTime}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-4 group-hover:text-white/90 transition-colors leading-tight">
                                    {post.title}
                                </h3>
                                <p className="text-white/50 text-sm mb-8 leading-relaxed line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5">
                                    <a href={post.link} className="text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">
                                        Read More
                                    </a>
                                    <i className="ri-arrow-right-up-line text-white/20 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"></i>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
