import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { View } from './Header';

interface FooterProps {
    onNavigate: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black text-white py-24 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
                <h2 className="font-display text-6xl md:text-8xl font-bold mb-8 leading-none tracking-tighter">
                    Let's <br/> Work <br/> <span className="text-accent">Together.</span>
                </h2>
            </div>
            <div className="flex flex-col justify-end items-start md:items-end">
                 <p className="text-gray-400 text-xl max-w-sm text-left md:text-right mb-8">
                    Have a project in mind? Let's turn your vision into a digital reality.
                 </p>
                 <button 
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-accent hover:text-white transition-all duration-300"
                 >
                    <Mail size={20} />
                    hello@sofyan.dev
                 </button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-12">
            <div className="col-span-1 md:col-span-2">
                <h3 className="font-display text-2xl font-bold mb-4">sofyan<span className="text-accent">.</span></h3>
                <p className="text-gray-500 max-w-xs">
                    Building the future of the web, one pixel at a time.
                </p>
            </div>

            <div>
                 <h4 className="font-mono text-xs uppercase text-gray-500 tracking-widest mb-6">Navigation</h4>
                 <ul className="space-y-4 font-medium cursor-pointer">
                    <li><button onClick={() => onNavigate('projects')} className="hover:text-accent transition-colors">Work</button></li>
                    <li><button onClick={() => onNavigate('about')} className="hover:text-accent transition-colors">About</button></li>
                    <li><button onClick={() => onNavigate('contact')} className="hover:text-accent transition-colors">Contact</button></li>
                 </ul>
            </div>

            <div>
                 <h4 className="font-mono text-xs uppercase text-gray-500 tracking-widest mb-6">Socials</h4>
                 <ul className="space-y-4 font-medium">
                    <li><a href="#" className="hover:text-accent transition-colors">Twitter</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">LinkedIn</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Instagram</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">GitHub</a></li>
                 </ul>
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-20 text-sm text-gray-600 font-mono">
            <p>© 2025 Vian Portfolio. Made with precision.</p>
            <button 
                onClick={scrollToTop}
                className="group flex items-center gap-2 mt-4 md:mt-0 hover:text-white transition-colors"
            >
                BACK TO TOP
                <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
            </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;