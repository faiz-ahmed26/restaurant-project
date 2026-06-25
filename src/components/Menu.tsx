import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles } from 'lucide-react';

// Import our custom images
import mainImg from '../assets/signature_dish.png';
import dessertImg from '../assets/gourmet_dessert.png';
import cocktailImg from '../assets/gourmet_cocktail.png';

// 3D Tilt Card Wrapper Component
const TiltCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Calculate rotation (max 10 degrees)
    const rX = -(mouseY / (height / 2)) * 10;
    const rY = (mouseX / (width / 2)) * 10;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ transformStyle: 'preserve-3d' }}
      className={`perspective-1000 ${className || ''}`}
    >
      {children}
    </motion.div>
  );
};

interface MenuItem {
  id: number;
  name: string;
  category: 'mains' | 'appetizers' | 'desserts' | 'mixology';
  price: string;
  description: string;
  image: string;
  tag?: string;
  rating: number;
}

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Creations' },
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Mains' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'mixology', name: 'Mixology' },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Celestial Wagyu Steak",
      category: 'mains',
      price: '$64',
      description: 'Premium A5 Wagyu ribeye, truffle potato mousse, heirloom carrots, gold leaf reduction.',
      image: mainImg,
      tag: 'Signature',
      rating: 5,
    },
    {
      id: 2,
      name: 'Chocolate Dome Surprise',
      category: 'desserts',
      price: '$24',
      description: 'Dark Belgian chocolate sphere, wild raspberry compote, warm cognac-caramel splash.',
      image: dessertImg,
      tag: 'Chef Special',
      rating: 5,
    },
    {
      id: 3,
      name: "The Golden Elixir",
      category: 'mixology',
      price: '$28',
      description: 'Oak-smoked Kentucky bourbon, edible 24k gold leaf, bitters, burnt orange mist.',
      image: cocktailImg,
      tag: 'Best Seller',
      rating: 5,
    },
    {
      id: 4,
      name: 'Pan-Seared Scallops',
      category: 'appetizers',
      price: '$32',
      description: 'Pan-seared Atlantic scallops, sunchoke purée, imperial caviar, lemon verbena broth.',
      image: mainImg,
      rating: 4.8,
    },
    {
      id: 5,
      name: 'Matcha Garden Dome',
      category: 'desserts',
      price: '$22',
      description: 'Uji matcha sponge, white chocolate pebbles, black sesame ganache, citrus dust.',
      image: dessertImg,
      rating: 4.9,
    },
    {
      id: 6,
      name: 'Smoked Lavender Sour',
      category: 'mixology',
      price: '$26',
      description: 'Artisanal dry gin, organic lavender syrup, egg white froth, applewood smoke dome.',
      image: cocktailImg,
      tag: 'New',
      rating: 4.7,
    },
  ];

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-bg-primary relative overflow-hidden transition-colors duration-300">
      
      {/* Background elements */}
      <div className="absolute top-[30%] left-[-10%] w-[400px] h-[400px] rounded-full blur-[150px] bg-gold/5 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full blur-[150px] bg-gold/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-gold font-medium text-sm tracking-widest uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 fill-gold text-gold" />
            Gastronomical Masterpieces
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-text-primary">
            Our Seasonal Menu
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium tracking-wide border transition-all duration-300 relative cursor-pointer ${
                activeCategory === cat.id
                  ? 'border-gold text-gold bg-gold-glow'
                  : 'border-border-custom text-text-secondary hover:border-gold hover:text-gold'
              }`}
            >
              {cat.name}
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 border border-gold rounded-full pointer-events-none"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <TiltCard className="h-full bg-bg-secondary border border-border-custom hover:border-gold/30 hover:shadow-2xl hover:shadow-gold-glow rounded-3xl overflow-hidden transition-all duration-500 flex flex-col">
                  
                  {/* Image wrapper */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-bg-primary">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                    />
                    {item.tag && (
                      <span className="absolute top-4 left-4 bg-gold text-bg-primary text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full shadow-md">
                        {item.tag}
                      </span>
                    )}
                    <div className="absolute bottom-4 right-4 bg-bg-primary/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gold border border-gold/20 flex items-center gap-1 shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                      {item.rating}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4" style={{ transform: 'translateZ(30px)' }}>
                    <div className="space-y-2 text-left">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-xl font-bold text-text-primary group-hover:text-gold transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-gold font-serif text-lg font-bold">{item.price}</span>
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    
                    {/* Interactive Button */}
                    <div className="pt-2 text-left">
                      <button className="text-xs font-bold text-gold hover:text-gold-hover tracking-wider uppercase flex items-center gap-1.5 transition-colors cursor-pointer group">
                        Learn Ingredients
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </button>
                    </div>

                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
