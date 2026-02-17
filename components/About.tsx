import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    
    // Parallax text
    gsap.fromTo(
      textRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: el,
          start: "top 70%",
        },
      }
    );

    // Image 3D Tilt Effect on mousemove
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;
      const { left, top, width, height } = imageRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      gsap.to(imageRef.current, {
        rotationY: x * 20,
        rotationX: -y * 20,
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
  }, []);

  return (
    <section id="about" ref={containerRef} className="min-h-screen py-24 bg-dark relative overflow-hidden">
      {/* Background Noise/Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        {/* Left: Content */}
        <div ref={textRef} className="md:w-1/2">
          <h4 className="font-mono text-[var(--accent-color)] text-sm uppercase tracking-widest mb-4">
            Who I Am
          </h4>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Forging digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              masterpieces.
            </span>
          </h2>
          <p className="font-sans text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
            I am a multidisciplinary creative developer obsessed with performance, interaction, and design. I don't just build websites; I craft digital experiences that leave a lasting impact.
          </p>
          
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h5 className="text-white font-bold text-2xl mb-1 font-display">5+</h5>
              <span className="text-gray-500 text-sm font-mono uppercase">Years Experience</span>
            </div>
            <div>
              <h5 className="text-white font-bold text-2xl mb-1 font-display">40+</h5>
              <span className="text-gray-500 text-sm font-mono uppercase">Projects Shipped</span>
            </div>
            <div>
              <h5 className="text-white font-bold text-2xl mb-1 font-display">12</h5>
              <span className="text-gray-500 text-sm font-mono uppercase">Awards Won</span>
            </div>
            <div>
              <h5 className="text-white font-bold text-2xl mb-1 font-display">100%</h5>
              <span className="text-gray-500 text-sm font-mono uppercase">Client Satisfaction</span>
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="md:w-1/2 flex justify-center">
          <div 
            ref={imageRef} 
            className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop" 
              alt="Portrait" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
            
            <div className="absolute bottom-8 left-8">
              <span className="block font-display text-white text-2xl font-bold">SOFYAN</span>
              <span className="block font-mono text-[var(--accent-color)] text-sm">Frontend Developer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;