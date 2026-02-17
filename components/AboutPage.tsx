import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Skills from './Skills';

gsap.registerPlugin(ScrollTrigger);

const AboutPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      
      // Text Reveal
      gsap.from(".reveal-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Image Tilt Effect
      const handleMouseMove = (e: MouseEvent) => {
        if (!imageRef.current) return;
        const { left, top, width, height } = imageRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;

        gsap.to(imageRef.current, {
          rotationY: x * 15,
          rotationX: -y * 15,
          duration: 0.5,
          ease: 'power2.out',
          transformPerspective: 1000,
        });
      };

      const imgContainer = imageRef.current;
      imgContainer?.addEventListener('mousemove', handleMouseMove);
      imgContainer?.addEventListener('mouseleave', () => {
        gsap.to(imgContainer, { rotationY: 0, rotationX: 0, duration: 0.5 });
      });

      return () => {
        imgContainer?.removeEventListener('mousemove', handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-background pt-32 transition-colors duration-500">
      
      {/* Bio Section */}
      <div className="container mx-auto px-6 md:px-12 mb-24">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Left: Content */}
          <div className="md:w-1/2 order-2 md:order-1">
            <h4 className="reveal-text font-mono text-accent text-sm uppercase tracking-widest mb-4">
              The Person Behind the Pixels
            </h4>
            <h1 className="reveal-text font-display text-5xl md:text-7xl font-bold text-foreground mb-8 leading-tight">
              Obsessed with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">
                Digital Perfection.
              </span>
            </h1>
            <div className="space-y-6 text-lg text-muted leading-relaxed">
              <p className="reveal-text">
                I am a multidisciplinary creative developer situated at the intersection of design and engineering. With over a decade of experience, I don't just write code; I craft digital narratives that engage, inspire, and convert.
              </p>
              <p className="reveal-text">
                My philosophy is simple: **Performance is a feature, and aesthetics are the function.** I build applications that feel alive, responding to user interaction with fluid precision.
              </p>
              <p className="reveal-text">
                When I'm not pushing pixels, you can find me exploring generative art, contributing to open-source, or searching for the perfect espresso shot.
              </p>
            </div>
            
            <div className="reveal-text mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8">
              <div>
                <span className="block text-4xl font-display font-bold text-foreground">5+</span>
                <span className="text-sm font-mono text-muted uppercase tracking-wider">Years Exp.</span>
              </div>
               <div>
                <span className="block text-4xl font-display font-bold text-foreground">AWWWARDS</span>
                <span className="text-sm font-mono text-muted uppercase tracking-wider">Honors</span>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="md:w-1/2 flex justify-center order-1 md:order-2">
            <div 
              ref={imageRef} 
              className="reveal-text relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop" 
                alt="Portrait" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-8 left-8">
                <span className="block font-display text-foreground text-2xl font-bold">SOFYAN</span>
                <span className="block font-mono text-accent text-sm">Frontend Engineer</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <Skills />
      
      {/* Philosophy / Quote */}
      <div className="bg-surface/30 py-24 border-y border-border mt-12">
         <div className="container mx-auto px-6 text-center max-w-4xl">
             <p className="font-display text-3xl md:text-5xl font-bold text-foreground/80 leading-tight">
                "Great software is like a great story. It should have a clear beginning, a compelling middle, and a satisfying conclusion."
             </p>
         </div>
      </div>

    </div>
  );
};

export default AboutPage;