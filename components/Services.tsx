import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: '01',
    title: 'Frontend Engineering',
    description: 'Building robust, scalable applications with pixel-perfect precision and advanced interactivity.',
    skills: ['React', 'Next.js', 'TypeScript', 'WebGL'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2670&auto=format&fit=crop'
  },
  {
    id: '02',
    title: 'UI/UX Design',
    description: 'Crafting intuitive digital experiences that merge aesthetics with functionality.',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'Motion'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: '03',
    title: 'Creative Coding',
    description: 'Pushing the boundaries of the web with immersive 3D environments and generative art.',
    skills: ['Three.js', 'GSAP', 'GLSL', 'Canvas'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'
  },
  {
    id: '04',
    title: 'Performance Strategy',
    description: 'Optimizing for speed, accessibility, and SEO to ensure maximum reach and retention.',
    skills: ['Core Vitals', 'SEO', 'A11y', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop'
  }
];

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // DESKTOP: Mouse Movement Logic
      const moveCursor = (e: MouseEvent) => {
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.5,
          ease: "power2.out"
        });
      };
      window.addEventListener('mousemove', moveCursor);

      // MOBILE: Scroll-based Highlights
      // As items scroll into center view, they get "active" styling
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767px)", () => {
         const items = gsap.utils.toArray('.service-item');
         items.forEach((item: any) => {
            gsap.to(item, {
               scrollTrigger: {
                  trigger: item,
                  start: "top 60%", // When top of item hits 60% of viewport
                  end: "bottom 40%", // When bottom of item hits 40% of viewport
                  toggleActions: "play reverse play reverse",
               },
               backgroundColor: "rgba(var(--bg-surface), 0.8)",
               borderColor: "var(--accent-color)",
               duration: 0.3
            });
            
            // Animate skills appearing
            const skills = item.querySelectorAll('.skill-tag');
            gsap.fromTo(skills, 
               { opacity: 0.5, scale: 0.95 },
               { 
                 opacity: 1, scale: 1,
                 stagger: 0.05,
                 scrollTrigger: {
                    trigger: item,
                    start: "top 60%",
                    end: "bottom 40%",
                    toggleActions: "play reverse play reverse",
                 }
               }
            );
         });
      });

      return () => {
        window.removeEventListener('mousemove', moveCursor);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (index: number) => {
    setActiveService(index);
    gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.3 });
  };

  const handleMouseLeave = () => {
    gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.3 });
  };

  return (
    <section 
      ref={containerRef} 
      id="services" 
      className="relative py-24 md:py-32 bg-background overflow-hidden cursor-auto md:cursor-none" 
      onMouseLeave={handleMouseLeave}
    >
      {/* Floating Image Reveal (Desktop Only) */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-[400px] h-[300px] pointer-events-none z-50 opacity-0 scale-0 -translate-x-1/2 -translate-y-1/2 hidden md:block"
      >
        <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl">
           {services.map((service, index) => (
             <img 
               key={service.id}
               src={service.image} 
               alt={service.title}
               className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${activeService === index ? 'opacity-100' : 'opacity-0'}`}
             />
           ))}
           <div className="absolute inset-0 bg-accent/10 mix-blend-overlay"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-12 md:mb-20">
          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground">
            Areas of <span className="text-accent">Expertise</span>
          </h2>
        </div>

        <div className="flex flex-col">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="service-item group border-t border-border py-12 md:py-16 transition-colors duration-300 md:hover:bg-surface/30 relative"
              onMouseEnter={() => handleMouseEnter(index)}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 md:gap-0">
                
                {/* ID & Title */}
                <div className="md:w-5/12">
                   <span className="font-mono text-accent text-sm mb-4 block">0{index + 1}</span>
                   <h3 className="font-display text-3xl md:text-5xl font-bold text-foreground md:group-hover:translate-x-4 transition-transform duration-500">
                     {service.title}
                   </h3>
                </div>

                {/* Description & Skills */}
                <div className="md:w-5/12">
                  <p className="text-lg text-muted mb-8 leading-relaxed max-w-md md:group-hover:text-foreground transition-colors">
                    {service.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    {service.skills.map(skill => (
                      <span 
                        key={skill} 
                        className="skill-tag px-3 py-1 rounded-full border border-border text-sm font-mono text-muted md:group-hover:border-accent md:group-hover:text-accent transition-colors bg-background/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="hidden md:flex md:w-1/12 justify-end">
                   <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-300 group-hover:scale-110">
                      <ArrowUpRight size={24} />
                   </div>
                </div>

              </div>
            </div>
          ))}
          <div className="border-t border-border"></div>
        </div>
      </div>
    </section>
  );
};

export default Services;