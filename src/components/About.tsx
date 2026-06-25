import React from 'react';
import { motion } from 'framer-motion';
import chefImg from '../assets/chef_portrait.png';
import dishImg from '../assets/signature_dish.png';
import { Quote, Award, Calendar, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-bg-secondary relative overflow-hidden transition-colors duration-300">
      
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Collage Panel */}
          <div className="lg:col-span-6 relative grid grid-cols-12 gap-4">
            {/* Primary Chef Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="col-span-8 overflow-hidden rounded-2xl border border-border-custom shadow-xl aspect-[3/4]"
            >
              <img
                src={chefImg}
                alt="Chef Portrait"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            {/* Secondary Plated Dish */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-span-6 absolute bottom-[-40px] right-0 overflow-hidden rounded-2xl border-4 border-bg-secondary shadow-2xl aspect-[1/1] w-[60%]"
            >
              <img
                src={dishImg}
                alt="Signature Dish"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute top-8 right-[-20px] bg-bg-primary/90 backdrop-blur-md p-4 rounded-xl border border-gold/20 shadow-lg max-w-[160px] hidden sm:block"
            >
              <div className="flex items-center gap-2 text-gold mb-1">
                <Award className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Top Rated</span>
              </div>
              <p className="text-[10px] text-text-secondary leading-tight">
                Voted Restaurant of the Year 2026.
              </p>
            </motion.div>
          </div>

          {/* Description Panel */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-8 mt-12 lg:mt-0">
            <div className="space-y-4">
              <span className="text-gold font-medium text-sm tracking-widest uppercase">
                Our Heritage & Vision
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-text-primary leading-tight">
                Crafting Culinary Art
              </h2>
              <div className="w-20 h-1 bg-gold rounded-full" />
            </div>

            <p className="text-text-secondary leading-relaxed">
              Founded in 2021 on the idea that dining is an art form, The Star seeks to make food a beautiful experience. We focus on local organic farming, clean cooking, and gorgeous plating that lets you enjoy every bite.
            </p>

            <blockquote className="relative p-6 bg-bg-primary border-l-4 border-gold rounded-r-xl shadow-sm text-text-primary/95 italic font-serif text-lg w-full">
              <Quote className="absolute top-2 right-4 w-10 h-10 text-gold/10 pointer-events-none" />
              "Fine dining is the creative translation of nature’s best gifts into delicious memories. We do not just cook; we capture moments of wonder on a plate."
              <cite className="block text-xs font-sans not-italic font-bold text-gold uppercase tracking-wider mt-3">
                — Chef John Laurent, Founder
              </cite>
            </blockquote>

            {/* Quick credentials grid */}
            <div className="grid grid-cols-2 gap-6 w-full pt-4">
              <div className="flex gap-3">
                <div className="p-3 bg-bg-primary rounded-xl border border-border-custom h-fit">
                  <Calendar className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-sm">Est. 2021</h4>
                  <p className="text-xs text-text-secondary">Years of refinement</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="p-3 bg-bg-primary rounded-xl border border-border-custom h-fit">
                  <Heart className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-sm">Passion First</h4>
                  <p className="text-xs text-text-secondary">Zero compromises</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
