import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Header, { View } from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Work from './components/Work';
import ProjectsPage from './components/ProjectsPage';
import AboutPage from './components/AboutPage';       // تأكد من الاسم الصحيح للملف
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

// Register GSAP plugins globally
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<View>('home');

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      clearTimeout(timer);
    };
  }, []);

  const handleNavigate = (view: View) => {
    setIsMenuOpen(false);
    // نستخدم Lenis للـ scroll لو موجود، أو window كبديل
    // lenis.scrollTo(0, { immediate: true });   ← لو عايز تستخدم Lenis هنا
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentView(view);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  if (isLoading) {
    return (
      <div className="loader-overlay fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 text-foreground bg-background">
        <h1 className="font-display text-4xl animate-pulse">
          SOFYAN <span className="text-accent">...</span>
        </h1>
        <div className="w-32 h-1 bg-surface rounded-full overflow-hidden">
          <div
            className="h-full bg-accent animate-[loading_1s_ease-in-out_infinite]"
            style={{ width: '50%' }}
          />
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%);  background-color: hsl(177, 97%, 43%); }
          }
        `}</style>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <div key="home-page">
            <Hero />
            <Work onViewAll={() => handleNavigate('projects')} />
            <Services />
            <Process />
            <Testimonials />
          </div>
        );

      case 'projects':
        return (
          <div key="projects-page">
            <ProjectsPage onBack={() => handleNavigate('home')} />
          </div>
        );

      case 'about':
        return (
          <div key="about-page">
            <AboutPage />
          </div>
        );

      case 'contact':
        return (
          <div key="contact-page">
            <ContactPage />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-accent selection:text-white transition-colors duration-500 flex flex-col justify-between">
      <CustomCursor />

      <Header
        toggleMenu={toggleMenu}
        isMenuOpen={isMenuOpen}
        onNavigate={handleNavigate}
        currentView={currentView}
      />

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-50 flex items-center justify-center transition-all duration-500 ${isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
          }`}
        style={{
          clipPath: isMenuOpen ? 'circle(150% at 100% 0)' : 'circle(0% at 100% 0)',
          transition: 'clip-path 0.6s ease-in-out, opacity 0.4s ease',
        }}
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-8 right-8 text-foreground hover:text-accent transition-colors p-4 text-xl"
          aria-label="Close menu"
        >
          Close
        </button>

        <nav className="flex flex-col gap-10 md:gap-12 text-center">
          {[
            { label: 'Home', val: 'home' },
            { label: 'Work', val: 'projects' },
            { label: 'About', val: 'about' },
            { label: 'Contact', val: 'contact' },
          ].map((item) => (
            <button
              key={item.val}
              onClick={() => handleNavigate(item.val as View)}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold hover:text-accent transition-colors duration-300"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <main className="flex-grow">{renderContent()}</main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;