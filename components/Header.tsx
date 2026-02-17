import React, { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Download } from 'lucide-react';

export type View = 'home' | 'projects' | 'about' | 'contact';

interface HeaderProps {
  toggleMenu: () => void;
  isMenuOpen: boolean;
  onNavigate: (view: View) => void;
  currentView: View;
}

const Header: React.FC<HeaderProps> = ({ toggleMenu, isMenuOpen, onNavigate, currentView }) => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    } else {
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const navItems: { label: string; view: View }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Work', view: 'projects' },
    { label: 'About', view: 'about' },
    { label: 'Contact', view: 'contact' }
  ];

  return (
    // أضفنا mix-blend-difference هنا لتشمل الهيدر بالكامل
    <header className="fixed top-6 left-0 right-0 z-[100] px-4 md:px-8 pointer-events-none mix-blend-difference">
      <div className="max-w-7xl mx-auto flex items-start justify-between">
        {/* Pill 1: Brand */}
        {/* جعلنا اللون أبيض ثابت (لأنه سينعكس للأسود فوق الخلفية البيضاء تلقائياً) */}
        <div className="pointer-events-auto border border-white/20 rounded-full backdrop-blur px-5 py-3 transition-all duration-300 hover:scale-105">
          <button onClick={() => onNavigate('home')} className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-1">
            sofyan<span className="text-accent">.</span>
          </button>
        </div>

        {/* Pill 2: Navigation (Desktop Only) */}
        <nav className="hidden md:flex pointer-events-auto border border-white/20 rounded-full px-8 py-3 items-center gap-8 font-medium text-sm">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.view)}
              className={`transition-colors relative group ${currentView === item.view ? 'text-white' : 'text-white/70'}`}
            >
              {item.label}
              <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-accent transition-all duration-300 ${currentView === item.view ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
          ))}
        </nav>

        {/* Pill 3: Actions */}
        <div className="pointer-events-auto flex items-center gap-3">
            {/* Theme Toggle */}
            <button 
                onClick={toggleTheme}
                className="border border-white/20 rounded-full p-3 transition-all duration-300 group"
                aria-label="Toggle Theme"
            >
                {isDark ? (
                    <Sun size={20} className="text-white group-hover:rotate-90 transition-transform duration-500" />
                ) : (
                    <Moon size={20} className="text-white group-hover:-rotate-12 transition-transform duration-500" />
                )}
            </button>

            {/* CV Button */}
            {/* استخدمنا اللون الأبيض ليتحول لأسود عند الحاجة */}
            <button 
                className="hidden md:flex bg-white text-black rounded-full px-6 py-3 font-semibold text-sm transition-all duration-300 items-center gap-2 hover:bg-accent hover:text-white"
            >
                <span>Resume</span>
                <Download size={16} />
            </button>

            {/* Mobile Menu Toggle */}
            <button 
                onClick={toggleMenu}
                className="md:hidden border border-white/20 rounded-full p-3 text-white"
            >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;