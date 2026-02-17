import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Mail, MapPin, Phone, Send, Check } from 'lucide-react';

const ContactPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from(".contact-anim", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', budget: '', message: '' });
      
      setTimeout(() => setIsSent(false), 3000);
    }, 1500);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-background pt-32 pb-20 transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="mb-16 md:mb-24">
          <h1 className="contact-anim font-display text-6xl md:text-8xl font-bold text-foreground mb-6">
            Let's Start a <br/> <span className="text-accent">Project.</span>
          </h1>
          <p className="contact-anim text-xl text-muted max-w-2xl">
            Interested in working together? We should queue up a time to chat. I’ll buy the coffee.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
          
          {/* Left: Contact Info */}
          <div className="w-full md:w-1/3 space-y-12">
            <div className="contact-anim">
               <h3 className="font-mono text-sm text-accent uppercase tracking-widest mb-4">Contact Details</h3>
               <div className="space-y-6">
                 <a href="mailto:hello@vian.dev" className="flex items-center gap-4 text-foreground hover:text-accent transition-colors group">
                    <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:border-accent bg-surface">
                        <Mail size={20} />
                    </div>
                    <span className="text-lg">hello@sofyan.dev</span>
                 </a>
                 <div className="flex items-center gap-4 text-foreground">
                    <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center bg-surface">
                        <MapPin size={20} />
                    </div>
                    <span className="text-lg">San Francisco, CA</span>
                 </div>
                 <div className="flex items-center gap-4 text-foreground">
                    <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center bg-surface">
                        <Phone size={20} />
                    </div>
                    <span className="text-lg">+1 (555) 123-4567</span>
                 </div>
               </div>
            </div>

            <div className="contact-anim">
               <h3 className="font-mono text-sm text-accent uppercase tracking-widest mb-4">Socials</h3>
               <div className="flex gap-4">
                 {['Twitter', 'LinkedIn', 'Instagram', 'GitHub'].map((social) => (
                    <a 
                      key={social} 
                      href="#" 
                      className="text-muted hover:text-foreground transition-colors underline decoration-border hover:decoration-accent underline-offset-4"
                    >
                      {social}
                    </a>
                 ))}
               </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="w-full md:w-2/3">
            <form onSubmit={handleSubmit} className="contact-anim space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted uppercase">What's your name?</label>
                  <input 
                    type="text" 
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full bg-surface border border-border rounded-xl p-4 text-foreground focus:outline-none focus:border-accent transition-colors placeholder:text-muted/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted uppercase">What's your email?</label>
                  <input 
                    type="email" 
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full bg-surface border border-border rounded-xl p-4 text-foreground focus:outline-none focus:border-accent transition-colors placeholder:text-muted/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-mono text-muted uppercase">Estimated Budget</label>
                <select 
                  value={formState.budget}
                  onChange={(e) => setFormState({...formState, budget: e.target.value})}
                  className="w-full bg-surface border border-border rounded-xl p-4 text-foreground focus:outline-none focus:border-accent transition-colors appearance-none"
                >
                  <option value="" disabled selected>Select a range</option>
                  <option value="5-10k">$5k - $10k</option>
                  <option value="10-25k">$10k - $25k</option>
                  <option value="25-50k">$25k - $50k</option>
                  <option value="50k+">$50k+</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-mono text-muted uppercase">Tell me about your project</label>
                <textarea 
                  rows={6}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="I need a new website for..."
                  className="w-full bg-surface border border-border rounded-xl p-4 text-foreground focus:outline-none focus:border-accent transition-colors placeholder:text-muted/30 resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting || isSent}
                className={`group w-full md:w-auto px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                  isSent 
                    ? 'bg-green-500 text-white' 
                    : 'bg-foreground text-background hover:bg-accent hover:text-white'
                }`}
              >
                {isSubmitting ? (
                   <span className="animate-pulse">Sending...</span>
                ) : isSent ? (
                   <>Message Sent <Check size={20} /></>
                ) : (
                   <>Send Message <Send size={20} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;