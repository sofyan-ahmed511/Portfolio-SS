import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Deep dive into requirements, user personas, and technical feasibility.',
    bg: 'bg-slate-900'
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'Architecting the solution, selecting the stack, and planning the roadmap.',
    bg: 'bg-slate-800'
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Creating high-fidelity prototypes and fluid interaction patterns.',
    bg: 'bg-slate-900'
  },
  {
    num: '04',
    title: 'Develop',
    desc: 'Writing clean, performant code with rigorous testing and optimization.',
    bg: 'bg-slate-800'
  },
  {
    num: '05',
    title: 'Launch',
    desc: 'Seamless deployment, monitoring, and continuous improvement.',
    bg: 'bg-slate-900'
  }
];

const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // DESKTOP: Pinned Scroll Animation
    mm.add("(min-width: 768px)", () => {
      const container = containerRef.current;
      const section = sectionRef.current;
      if (!container || !section) return;

      gsap.set(container, { clearProps: "all" });

      const getScrollAmount = () => -(container.scrollWidth - window.innerWidth);

      const tween = gsap.to(container, {
        x: getScrollAmount,
        ease: "none",
        force3D: true
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${container.scrollWidth - window.innerWidth}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-950 text-slate-50">

      {/* 
         Desktop: h-screen for pinning
         Mobile: Min-h-screen or just padding
      */}
      <div className="h-auto py-24 md:py-0 md:h-screen flex flex-col justify-center">

        <div className="container mx-auto px-6 md:px-12 mb-8 md:mb-12 shrink-0 flex justify-between items-end">
          <h2 className="font-display text-4xl md:text-6xl font-bold">
            The <span className="text-accent">Workflow</span>
          </h2>
          {/* Mobile Swipe Indicator */}
          <div className="md:hidden flex items-center gap-2 text-slate-500 text-sm font-mono animate-pulse">
            <span>Swipe</span>
            <ArrowRight size={16} />
          </div>
        </div>
        {/* 
          Container:
          Mobile: Overflow-x-auto + Snap-x for native swipe experience
          Desktop: Flex row managed by GSAP
        */}
        <div
          ref={containerRef}
          className="flex px-6 md:px-12 gap-6 md:gap-12 items-center 
                     w-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar
                     md:w-max md:overflow-visible md:snap-none">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`shrink-0 w-[85vw] md:w-[40vw] lg:w-[30vw] h-[50vh] md:h-[60vh] rounded-3xl p-8 md:p-12 flex flex-col justify-between border border-white/5 transition-transform hover:scale-[1.02] duration-500 shadow-xl ${step.bg} snap-center`}
            >
              <div className="flex justify-between items-start">
                <span className="font-display text-6xl md:text-8xl font-bold opacity-10">
                  {step.num}
                </span>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}

          {/* End Spacer for Mobile Scroll */}
          <div className="w-[5vw] shrink-0 md:hidden"></div>
          {/* End Spacer for Desktop Scroll */}
          <div className="hidden md:block w-[10vw]"></div>
        </div>

      </div>
    </section>
  );
};

export default Process;