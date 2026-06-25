import React from 'react';
import { ThreeDScene } from './ThreeDScene';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center py-12 overflow-hidden bg-bg-primary">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-60 transition-opacity">
        <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full blur-[120px] dark:radial-glow-dark radial-glow-light" />
        <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] rounded-full blur-[100px] dark:radial-glow-dark radial-glow-light" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        
        {/* Left text panel */}
        <div className="lg:col-span-6 flex flex-col items-start text-left space-y-8">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold-glow text-gold font-medium text-xs tracking-wider uppercase"
          >
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            Michelin Star Dining Experience
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-black tracking-tight leading-[1.05] text-text-primary"
            >
              Where Flavor Meets <br />
              <span className="text-gold relative inline-block">
                Artistry
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-gold/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-text-secondary text-lg max-w-lg leading-relaxed"
            >
              Indulge in a culinary odyssey. L'Étoile blends traditional French gastronomy with avant-garde molecular design, crafted daily by Michelin-starred culinary maestros.
            </motion.p>
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#booking"
              className="px-8 py-4 rounded-full bg-gold text-bg-primary font-bold hover:bg-gold-hover hover:shadow-lg hover:shadow-gold-glow transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-[1.02] active:scale-[0.98]"
            >
              Reserve Table
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#menu"
              className="px-8 py-4 rounded-full border border-border-custom text-text-primary font-bold hover:bg-bg-secondary transition-all duration-300 text-center hover:scale-[1.02] active:scale-[0.98]"
            >
              Explore Menu
            </a>
          </motion.div>

          {/* Stats/Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-4 border-t border-border-custom w-full max-w-md"
          >
            <div>
              <div className="font-serif text-3xl font-bold text-gold">3★</div>
              <div className="text-xs text-text-secondary uppercase tracking-wider mt-1">Michelin Rated</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-text-primary">100%</div>
              <div className="text-xs text-text-secondary uppercase tracking-wider mt-1">Organic Sourced</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-text-primary">4.9★</div>
              <div className="text-xs text-text-secondary uppercase tracking-wider mt-1">Customer Score</div>
            </div>
          </motion.div>

        </div>

        {/* Right 3D panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="lg:col-span-6 relative w-full flex items-center justify-center"
        >
          {/* Neon background circle behind canvas */}
          <div className="absolute w-[80%] aspect-square rounded-full bg-gold/5 blur-[80px]" />
          <ThreeDScene />
        </motion.div>

      </div>
    </section>
  );
};
