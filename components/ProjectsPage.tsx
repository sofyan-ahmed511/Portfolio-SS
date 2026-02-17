
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ArrowLeft, Search, Filter, X, ExternalLink } from 'lucide-react';
import { gsap } from 'gsap';
import { projects } from '../data';
import { Project } from '../types';

interface ProjectsPageProps {
  onBack: () => void;
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onBack }) => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = filter === 'All' || project.category === filter;
      const matchesSearch = 
        project.title.toLowerCase().includes(search.toLowerCase()) || 
        project.description.toLowerCase().includes(search.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [filter, search]);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const ctx = gsap.context(() => {
      gsap.from(".project-card-enter", {
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "all"
      });
    }, containerRef);

    return () => ctx.revert();
  }, [filter, search]); // Re-animate on filter change

  return (
    <div ref={containerRef} className="min-h-screen bg-background pt-32 pb-20 px-4 md:px-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <button 
            onClick={onBack}
            className="group flex items-center gap-2 text-muted hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </button>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6">
            Selected <span className="text-accent">Works</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl">
            A curated collection of projects exploring the intersection of design, technology, and user experience.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16 bg-surface/50 border border-border p-4 rounded-2xl backdrop-blur-sm">
          
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-accent text-white shadow-lg shadow-accent/25' 
                    : 'bg-background text-muted hover:text-foreground border border-border hover:border-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-auto min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search projects, tags..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2 text-foreground focus:outline-none focus:border-accent transition-colors"
            />
            {search && (
              <button 
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="project-card-enter group bg-surface border border-border rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-white border border-white/10">
                  {project.year}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-4">
                  <span className="text-accent text-xs font-mono tracking-widest uppercase mb-2 block">{project.category}</span>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-background border border-border rounded text-[10px] uppercase font-mono text-muted">
                      {tag}
                    </span>
                  ))}
                </div>

                <a 
                  href="#" 
                  className="w-full py-3 rounded-xl bg-background border border-border text-foreground font-semibold flex items-center justify-center gap-2 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300"
                >
                  View Case Study <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-foreground mb-2">No projects found</h3>
            <p className="text-muted">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;