import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  content: string;
  date: string;
}

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  const list: Testimonial[] = [
    {
      id: 1,
      name: 'Eleanor Vance',
      role: 'Culinary Critic, Food & Wine',
      rating: 5,
      content: "The A5 Wagyu was an absolute revelation. Plated like a piece of cosmic sculpture, the pairing with gold-leaf reduction blew my expectations away. L'Étoile sets a new standard for fine dining aesthetics.",
      date: 'June 2026',
    },
    {
      id: 2,
      name: 'Marcus Thorne',
      role: 'Connoisseur',
      rating: 5,
      content: "From the live 3D table selection to the custom smoked cocktails, the attention to detail is pristine. It's not just a restaurant; it's a multi-sensory theater of gastronomy.",
      date: 'May 2026',
    },
    {
      id: 3,
      name: 'Sophia Lorenza',
      role: 'Lifestyle Journalist',
      rating: 5,
      content: 'The chocolate dome dessert is poetry in motion. The combination of dark Belgian cocoa and warm cognac pour-over left us speechless. The service matches the stellar food.',
      date: 'April 2026',
    },
  ];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  // Helper to get card style based on position relative to the top card
  const getCardStyle = (cardIndex: number) => {
    // Calculate relative index
    const relativePos = (cardIndex - index + list.length) % list.length;
    
    if (relativePos === 0) {
      return {
        zIndex: 30,
        scale: 1,
        y: 0,
        opacity: 1,
        pointerEvents: 'auto' as const,
      };
    } else if (relativePos === 1) {
      return {
        zIndex: 20,
        scale: 0.93,
        y: 28,
        opacity: 0.7,
        pointerEvents: 'none' as const,
      };
    } else {
      return {
        zIndex: 10,
        scale: 0.86,
        y: 56,
        opacity: 0.4,
        pointerEvents: 'none' as const,
      };
    }
  };

  return (
    <section id="testimonials" className="py-24 bg-bg-primary relative overflow-hidden transition-colors duration-300">
      
      {/* Visual background details */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-20">
          <span className="text-gold font-medium text-sm tracking-widest uppercase flex items-center justify-center gap-2">
            <Quote className="w-4 h-4 text-gold fill-gold" />
            Guest Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-text-primary">
            Voices of L'Étoile
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        {/* 3D Stack Container */}
        <div className="relative h-[380px] sm:h-[320px] flex items-center justify-center">
          {list.map((item, itemIdx) => {
            const style = getCardStyle(itemIdx);

            return (
              <motion.div
                key={item.id}
                style={{ 
                  transformOrigin: 'top center',
                  position: 'absolute',
                  width: '100%',
                  maxWidth: '650px',
                }}
                animate={style}
                transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                className="bg-bg-secondary border border-border-custom hover:border-gold/30 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between text-left"
              >
                {/* Quote Icon Background */}
                <Quote className="absolute top-6 right-8 w-20 h-20 text-gold/5 pointer-events-none" />

                <div className="space-y-6 z-10">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-text-primary text-base sm:text-lg font-serif italic leading-relaxed">
                    "{item.content}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center justify-between border-t border-border-custom pt-6 mt-6 z-10">
                  <div>
                    <h4 className="font-serif font-bold text-text-primary text-base">
                      {item.name}
                    </h4>
                    <p className="text-xs text-text-secondary">
                      {item.role}
                    </p>
                  </div>
                  <span className="text-xs text-gold font-medium uppercase tracking-wider">
                    {item.date}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Buttons Controls */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={handlePrev}
            className="p-3.5 rounded-full border border-border-custom hover:border-gold text-text-secondary hover:text-gold hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            type="button"
            onClick={handleNext}
            className="p-3.5 rounded-full border border-border-custom hover:border-gold text-text-secondary hover:text-gold hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
