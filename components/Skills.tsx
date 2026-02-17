import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'React', icon: 'react', color: '#61DAFB', level: 98, category: 'Frontend' },
  { name: 'TypeScript', icon: 'typescript', color: '#3178C6', level: 95, category: 'Language' },
  { name: 'Next.js', icon: 'nextdotjs', color: '#ffffff', className: 'dark:invert-0 invert', level: 96, category: 'Framework' }, 
  { name: 'Tailwind', icon: 'tailwindcss', color: '#06B6D4', level: 99, category: 'Styling' },
  { name: 'Node.js', icon: 'nodedotjs', color: '#339933', level: 90, category: 'Backend' },
  { name: 'WebGL', icon: 'webgl', color: '#990000', level: 85, category: 'Graphics' },
  { name: 'Figma', icon: 'figma', color: '#F24E1E', level: 92, category: 'Design' },
  { name: 'GSAP', icon: 'greensock', color: '#88CE02', level: 94, category: 'Animation' },
  { name: 'Three.js', icon: 'threedotjs', color: '#ffffff', className: 'dark:invert-0 invert', level: 88, category: '3D' },
  { name: 'GraphQL', icon: 'graphql', color: '#E10098', level: 85, category: 'Data' },
  { name: 'PostgreSQL', icon: 'postgresql', color: '#4169E1', level: 80, category: 'Database' },
  { name: 'Docker', icon: 'docker', color: '#2496ED', level: 75, category: 'DevOps' },
  { name: 'AWS', icon: 'amazonaws', color: '#FF9900', level: 70, category: 'Cloud' },
  { name: 'Vite', icon: 'vite', color: '#646CFF', level: 95, category: 'Tooling' },
  { name: 'Git', icon: 'git', color: '#F05032', level: 98, category: 'Version Control' },
];

const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Header Fade Up
      gsap.from("#skills-header", {
        scrollTrigger: { trigger: "#skills", start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      // Grid Items Stagger
      gsap.from(".skill-item", {
        scrollTrigger: { trigger: "#skills-grid", start: "top 85%" },
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out"
      });

      // Progress Bar Animation with Counter
      const items = gsap.utils.toArray('.skill-item');
      items.forEach((item: any) => {
        const bar = item.querySelector('.skill-progress-fill');
        const width = bar.dataset.width;
        
        gsap.fromTo(bar, 
          { width: "0%" },
          { 
            width: `${width}%`, 
            duration: 1.2, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    // Changed bg to surface to distinguish from the testimonials section above
    <section id="skills" ref={containerRef} className="py-24 bg-surface/50 border-t border-border relative overflow-hidden">
        
        <div className="container mx-auto px-6 relative z-10">
             
             {/* Header - Simplified for footer lead-in */}
             <div id="skills-header" className="mb-16 text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                    <span className="font-mono text-accent text-xs uppercase tracking-widest">Tech Arsenal</span>
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
                    The <span className="text-accent">Toolbox</span>
                </h2>
             </div>

             <div id="skills-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
                {skills.map((skill, index) => (
                    <div 
                        key={index} 
                        className="skill-item group relative p-5 bg-background border border-border rounded-xl hover:border-transparent transition-all duration-300 hover:-translate-y-1"
                    >
                        {/* Dynamic Border Gradient */}
                        <div 
                            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                                padding: '1px',
                                background: `linear-gradient(135deg, ${skill.color}, transparent)`
                            }}
                        >
                            <div className="w-full h-full bg-background rounded-xl"></div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 flex flex-col items-center text-center h-full">
                            {/* Icon */}
                            <div 
                                className="w-12 h-12 mb-4 p-2.5 bg-surface rounded-xl border border-border group-hover:shadow-[0_0_20px_-5px_rgba(0,0,0,0.1)] transition-all duration-300 flex items-center justify-center"
                                style={{ boxShadow: `0 0 0 0 ${skill.color}00` }}
                            >
                                <img 
                                    src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color.replace('#', '')}`}
                                    alt={skill.name}
                                    className={`w-full h-full object-contain transition-transform duration-300 group-hover:scale-110 ${skill.className || ''}`}
                                />
                            </div>

                            {/* Name */}
                            <h3 className="font-display font-bold text-foreground text-sm mb-1 group-hover:text-accent transition-colors">
                                {skill.name}
                            </h3>
                            
                            {/* Progress Bar */}
                            <div className="w-full mt-auto pt-3">
                                <div className="h-1 w-full bg-surface border border-border/50 rounded-full overflow-hidden">
                                    <div 
                                        className="skill-progress-fill h-full rounded-full relative"
                                        data-width={skill.level}
                                        style={{ 
                                            width: '0%',
                                            backgroundColor: skill.color 
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
             </div>

        </div>
    </section>
  );
};

export default Skills;