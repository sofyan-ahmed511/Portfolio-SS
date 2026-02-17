import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating Animation (Continuous)
      gsap.to(imageRef.current, {
        y: -15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Staggered Entrance
      const tl = gsap.timeline();
      tl.from(imageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
      })
        .from(textRef.current?.children || [], {
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out'
        }, '-=1')
        .from(statsRef.current?.children || [], {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out'
        }, '-=0.6');

// Parallax Effect (Mobile & Desktop) - النسخة المحسنة
gsap.to(imageRef.current, {
  yPercent: 30,           // بدل y: 200 → أقل حركة + نسبي أفضل
  ease: "none",
  scrollTrigger: {
    trigger: containerRef.current,
    start: "top top",
    end: "bottom top",
    scrub: true,
    invalidateOnRefresh: true,   // مهم جدًا
  }
});

gsap.to(textRef.current, {
  yPercent: 15,           // حركة أقل من الصورة (أبطأ)
  ease: "none",
  scrollTrigger: {
    trigger: containerRef.current,
    start: "top top",
    end: "bottom top",
    scrub: true,
    invalidateOnRefresh: true,
  }
});

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="home" className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden pt-28 pb-12 md:py-0 bg-background transition-colors duration-500">

      {/* --- NEW BACKGROUND SYSTEM --- */}

      {/* 1. Base Noise Texture (Subtle) */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none z-0"></div>

      {/* 2. Diagonal Stripes Pattern with Fade Mask */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-10 dark:opacity-[0.07]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg, 
            var(--text-main) 0px, 
            var(--text-main) 1px, 
            transparent 1px, 
            transparent 24px
          )`,
          maskImage: 'linear-gradient(135deg, black 0%, rgba(0,0,0,0.5) 40%, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(135deg, black 0%, rgba(0,0,0,0.5) 40%, transparent 70%)'
        }}
      ></div>

      {/* 3. Ambient Glow Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-accent/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen dark:mix-blend-normal transition-colors duration-500 animate-pulse-slow" />
      <div className="absolute bottom-[0%] right-[-10%] w-[50vw] h-[50vw] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen dark:mix-blend-normal transition-colors duration-500" />

      {/* --- CONTENT --- */}

      <div className="flex-1 container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-8 relative z-10 h-full">

        {/* Image / Graphic Side */}
        <div className="relative w-full md:w-5/12 flex justify-center md:justify-end group order-1 md:order-2">
          <div
            ref={imageRef}
            className="relative w-[70vw] h-[70vw] md:w-[35vw] md:h-[35vw] max-w-[500px] max-h-[500px] z-10"
          >
            {/* Glowing Blob Backlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent to-blue-600 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] animate-[morph_8s_ease-in-out_infinite] opacity-40 blur-2xl group-hover:opacity-60 transition-opacity duration-500"></div>

            {/* Masked Image (Blob Shape) */}
            <div className="absolute inset-2 bg-surface rounded-[60%_40%_30%_70%/60%_30%_70%_40%] animate-[morph_8s_ease-in-out_infinite] overflow-hidden border-2 border-accent/30 shadow-2xl">
              <img
                src="https://i.ibb.co/9mZBw2vw/sss-bd.png"
                alt="Vian Portfolio Visual"
                className="w-full h-full object-cover scale-210 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div ref={textRef} className="w-full md:w-6/12 text-center md:text-left order-2 md:order-1 flex flex-col justify-center">
          <h3 className="font-mono text-accent text-lg md:text-xl font-medium mb-4 tracking-wide">Hello, I'm</h3>
          <h1 className="font-display text-6xl md:text-8xl font-bold mb-6 leading-[0.9] tracking-tighter text-foreground">
            SOFYAN <span className="text-accent">.</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-bold text-muted mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Front-end Developer</span> & UI Designer
          </h2>

          <p className="text-muted text-lg leading-relaxed max-w-lg mx-auto md:mx-0 mb-10">
            I craft high-performance, visually stunning web experiences. Specializing in React, WebGL, and modern UI/UX design principles to build the future of the web.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 mb-12">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="p-3 rounded-full bg-surface border border-border text-foreground hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 shadow-md hover:-translate-y-1">
                <Icon size={20} />
              </a>
            ))}
          </div>

          <div className="flex items-center justify-center md:justify-start gap-6">
            <button
              className="px-8 py-4 bg-accent text-white rounded-full font-bold text-lg shadow-[0_4px_20px_rgba(14,165,233,0.3)] hover:shadow-[0_6px_30px_rgba(14,165,233,0.5)] hover:scale-105 transition-all duration-300"
            >
              Hire Me
            </button>
            <button
              className="px-8 py-4 bg-transparent border border-border text-foreground rounded-full font-bold text-lg hover:border-accent hover:text-accent transition-all duration-300"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar (Absolute Bottom) */}
      <div className="absolute bottom-0 left-0 w-full bg-surface/50 border-t border-border backdrop-blur-md py-6 z-20">
        <div ref={statsRef} className="container mx-auto px-6 flex flex-wrap justify-around items-center gap-6 md:gap-0">
          {[
            { num: '10+', label: 'Years of Experience' },
            { num: '30+', label: 'Projects Completed' },
            { num: '5+', label: 'Tech Mastered' },
            { num: '100+', label: 'Happy Clients' }
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-3 group cursor-default">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground group-hover:text-accent transition-colors">{stat.num}</h3>
              <p className="text-xs md:text-sm text-muted uppercase tracking-wider leading-tight text-left">{stat.label.split(' ')[0]} <br /> {stat.label.split(' ')[1]}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes morph {
          0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
          100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
        }
        .animate-pulse-slow {
          animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;