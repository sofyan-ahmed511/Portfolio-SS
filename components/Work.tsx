import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { projects } from '../data';

gsap.registerPlugin(ScrollTrigger);

interface WorkProps {
  onViewAll: () => void;
}

const Work: React.FC<WorkProps> = ({ onViewAll }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Use the first 5 projects for the highlighted reel
  const featuredProjects = projects.slice(0, 5);

  useEffect(() => {
    // Media query context for responsive animations
    const mm = gsap.matchMedia();

    // DESKTOP: Horizontal Scroll
    mm.add("(min-width: 768px)", () => {
      const wrapper = wrapperRef.current;
      const container = containerRef.current;

      if (!wrapper || !container) return;

      gsap.set(container, { clearProps: "all" });

      const getScrollAmount = () => -(container.scrollWidth - window.innerWidth);

      const tween = gsap.to(container, {
        x: getScrollAmount,
        ease: "none",
        force3D: true,
      });

      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: () => `+=${container.scrollWidth - window.innerWidth}`,
        pin: true,
        animation: tween,
        scrub: 0.5,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      });
    });

    // MOBILE: Vertical Staggered Entrance
    mm.add("(max-width: 767px)", () => {
        const cards = gsap.utils.toArray('.mobile-project-card');
        
        cards.forEach((card: any) => {
            gsap.fromTo(card, 
                { y: 50, opacity: 0, scale: 0.95 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%", // Start animation when top of card hits 85% of viewport height
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    });

    return () => mm.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="work" 
      className="bg-background relative transition-colors duration-500"
    >
      {/* 
        Wrapper: 
        Desktop: Pinned container (h-screen).
        Mobile: Auto height, normal flow.
      */}
      <div ref={wrapperRef} className="h-auto md:h-screen w-full flex flex-col overflow-hidden">
        
        {/* Header Section */}
        <div className="w-full px-6 py-12 md:pt-20 md:pb-10 shrink-0 z-10 relative">
          <div className="container mx-auto flex justify-between items-end border-b border-border/50 pb-6">
            <div>
              <h4 className="font-mono text-accent text-sm uppercase tracking-widest mb-2">Selected Works</h4>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground">Featured Projects</h2>
            </div>
            <button 
              onClick={onViewAll}
              className="hidden md:flex items-center gap-2 text-muted hover:text-accent transition-colors group px-6 py-3 border border-border rounded-full hover:border-accent hover:bg-accent/5"
            >
              <span className="font-medium font-mono text-sm uppercase">View All Projects</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Scroll Track */}
        <div className="flex-1 w-full relative flex items-center md:pb-12">
          <div 
            ref={containerRef} 
            className="flex flex-col md:flex-row w-full md:w-fit px-6 md:px-12 gap-12 items-center h-fit md:h-auto pb-12 md:pb-0"
          >
            {/* Desktop Left Spacer */}
            <div className="hidden md:block w-4" />

            {featuredProjects.map((project, i) => (
              <div 
                key={project.id}
                className="mobile-project-card w-full md:w-[650px] flex-shrink-0"
              >
                {/* Project Card */}
                <div className="w-full aspect-[4/3] md:aspect-[16/10] group relative bg-surface border border-border rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 hover:-translate-y-2 flex flex-col">
                  
                  {/* Image Area */}
                  <div className="relative h-[65%] w-full overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
                    
                    {/* Floating Client Badge */}
                    {project.client && (
                      <div className="absolute top-6 left-6 bg-background/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-border flex items-center gap-2 shadow-lg">
                         <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                         <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">{project.client}</span>
                      </div>
                    )}
                  </div>

                  {/* Content Area */}
                  <div className="p-6 md:p-8 flex flex-col justify-between flex-1 relative bg-surface">
                     {/* Big Number */}
                     <div className="absolute -top-12 right-6 text-7xl md:text-8xl font-display font-bold text-foreground/5 pointer-events-none select-none">
                       0{i + 1}
                     </div>

                     <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-3">
                           <span className="text-accent text-xs font-mono font-bold tracking-widest uppercase border border-accent/20 px-2 py-1 rounded bg-accent/5">
                             {project.category}
                           </span>
                           <span className="text-muted text-xs font-mono">{project.year}</span>
                        </div>
                        
                        <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        
                        <p className="text-muted text-sm md:text-base leading-relaxed line-clamp-2">
                          {project.description}
                        </p>
                     </div>

                     {/* Footer Actions */}
                     <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/50">
                       <div className="flex gap-2">
                         {project.tags.slice(0, 3).map(tag => (
                           <span key={tag} className="text-[10px] md:text-xs font-medium text-muted/80 bg-background px-2 py-1 rounded-md border border-border">
                             {tag}
                           </span>
                         ))}
                       </div>

                       <button 
                         onClick={onViewAll}
                         className="w-10 h-10 rounded-full border border-border bg-background flex items-center justify-center text-foreground group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 shadow-sm"
                         aria-label="View Details"
                       >
                         <ArrowUpRight size={18} />
                       </button>
                     </div>
                  </div>

                </div>
              </div>
            ))}

            {/* "See More" Card */}
            <div className="mobile-project-card flex w-full md:w-[350px] aspect-auto md:h-[60vh] flex-shrink-0 items-center justify-center">
              <div 
                onClick={onViewAll}
                className="w-full h-40 md:h-full rounded-[2rem] border-2 border-dashed border-border hover:border-accent hover:bg-accent/5 transition-all duration-300 cursor-pointer flex md:flex-col items-center justify-center gap-6 group bg-surface/30 backdrop-blur-sm p-6 md:p-0"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface border border-border flex items-center justify-center text-muted group-hover:text-accent group-hover:scale-110 transition-all duration-500 shadow-xl">
                  <Layers size={24} className="md:w-8 md:h-8" />
                </div>
                <div className="text-left md:text-center">
                  <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-1 md:mb-2">View Archive</h3>
                  <p className="text-muted text-xs md:text-sm font-mono uppercase tracking-widest">Explore All Projects</p>
                </div>
                {/* Mobile only arrow */}
                <ArrowRight className="md:hidden ml-auto text-muted group-hover:text-accent" />
              </div>
            </div>
            
            {/* Desktop End Spacer */}
            <div className="hidden md:block w-[5vw] flex-shrink-0" />

          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;