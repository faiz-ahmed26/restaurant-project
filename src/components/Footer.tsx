import React, { useState } from 'react';
import { UtensilsCrossed, Send, Phone, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-bg-secondary border-t border-border-custom pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left mb-16">
        
        {/* Info Column */}
        <div className="space-y-6">
          <a href="#home" className="flex items-center gap-2 group w-fit">
            <UtensilsCrossed className="w-6 h-6 text-gold group-hover:rotate-45 transition-transform duration-500" />
            <span className="font-serif text-2xl font-bold tracking-widest text-text-primary">
              THE STAR
            </span>
          </a>
          <p className="text-text-secondary text-sm leading-relaxed">
            Crafting multisensory dining experiences. Indulge in refined premium culinary heritage under a canopy of stars.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-full border border-border-custom hover:border-gold hover:text-gold text-text-secondary transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="p-2 rounded-full border border-border-custom hover:border-gold hover:text-gold text-text-secondary transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="#" className="p-2 rounded-full border border-border-custom hover:border-gold hover:text-gold text-text-secondary transition-colors" aria-label="Twitter">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-text-primary">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-sm text-text-secondary">
            <li>
              <a href="#home" className="hover:text-gold transition-colors">Home Base</a>
            </li>
            <li>
              <a href="#about" className="hover:text-gold transition-colors">Our Story</a>
            </li>
            <li>
              <a href="#menu" className="hover:text-gold transition-colors">Gastronomy Menu</a>
            </li>
            <li>
              <a href="#booking" className="hover:text-gold transition-colors">Book a Table</a>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-text-primary">
            Visit Us
          </h4>
          <ul className="space-y-3 text-sm text-text-secondary">
            <li className="flex gap-3 items-start">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>120 Park Avenue, New York, NY 10017, USA</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>+1 (212) 555-0199</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <span>reservations@thestar-restaurant.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-text-primary">
            Join the Club
          </h4>
          <p className="text-text-secondary text-sm">
            Receive exclusive updates, culinary recipes, and first access to seasonal menus.
          </p>

          <form onSubmit={handleSubscribe} className="relative flex">
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-full border border-border-custom bg-bg-primary text-text-primary text-xs focus:outline-none focus:border-gold transition-colors pr-12"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 bg-gold hover:bg-gold-hover text-bg-primary rounded-full transition-colors cursor-pointer"
              aria-label="Subscribe"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {subscribed && (
            <p className="text-xs text-gold font-medium text-left animate-pulse">
              Thank you! Welcome to The Star club.
            </p>
          )}
        </div>

      </div>

      {/* Under footer */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-border-custom text-center text-xs text-text-secondary flex flex-col sm:flex-row justify-between gap-4">
        <p>© 2026 The Star Restaurant. All culinary rights reserved.</p>
        <p>Design curated with celestial elegance.</p>
      </div>
    </footer>
  );
};
