import React from 'react';
import { Quote } from 'lucide-react';
import { testimonials } from '../data';

const Testimonials: React.FC = () => {
    // Duplicate array for infinite loop effect
    // We double the data to create a seamless scroll track
    const marqueeData = [...testimonials, ...testimonials];

    return (
        <section className="py-24 bg-background overflow-hidden relative">
            <div className="container mx-auto px-6 mb-16 text-center">
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                    Client <span className="text-accent">Stories</span>
                </h2>
            </div>

            {/* 
        Marquee Container 
        Using a single flex track that moves -50% of its width.
        Since the track contains 2 sets of data, moving 50% places the start of Set 2
        exactly where Set 1 started, creating an imperceptible loop.
      */}
            <div className="relative w-full overflow-hidden mask-gradient">
                <div className="flex w-max animate-marquee gap-8 py-4 px-6">
                    {marqueeData.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="w-[85vw] md:w-[450px] flex-shrink-0 bg-surface border border-border rounded-2xl p-8 whitespace-normal hover:border-accent/50 transition-colors duration-300 flex flex-col justify-between h-full"
                        >
                            <div>
                                <Quote className="text-accent mb-6 opacity-80" size={32} />
                                <p className="text-lg text-foreground/90 font-medium leading-relaxed mb-6 line-clamp-4">
                                    "{item.text}"
                                </p>
                            </div>
                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-10 h-10 rounded-full bg-accent/20 overflow-hidden shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h5 className="font-display font-bold text-foreground">{item.name}</h5>
                                    <p className="text-sm font-mono text-muted">{item.role}, {item.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .mask-gradient {
            mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        .animate-marquee {
            animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
            animation-play-state: paused;
        }
      `}</style>
        </section>
    );
};

export default Testimonials;