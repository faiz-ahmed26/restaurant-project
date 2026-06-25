import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, Clock, Compass, HelpCircle, CheckCircle, X } from 'lucide-react';

interface Table {
  id: number;
  name: string;
  seats: number;
  status: 'available' | 'reserved';
  description: string;
  gridArea: string; // for placing on floor layout
}

export const Booking: React.FC = () => {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [showModal, setShowModal] = useState(false);

  const tables: Table[] = [
    { id: 1, name: 'Table 1', seats: 2, status: 'available', description: 'Window view overlooking gardens', gridArea: 'col-start-2 row-start-2' },
    { id: 2, name: 'Table 2', seats: 4, status: 'reserved', description: 'Intimate terrace alcove', gridArea: 'col-start-4 row-start-2' },
    { id: 3, name: 'Table 3', seats: 2, status: 'available', description: 'Quiet fireside nook', gridArea: 'col-start-2 row-start-4' },
    { id: 4, name: 'Table 4', seats: 4, status: 'available', description: 'Exclusive Chef VIP booth', gridArea: 'col-start-4 row-start-4' },
    { id: 5, name: 'Table 5', seats: 6, status: 'available', description: 'Grand central stage dining room', gridArea: 'col-start-3 row-start-3' },
    { id: 6, name: 'Table 6', seats: 4, status: 'reserved', description: 'Energetic lounge bar side', gridArea: 'col-start-5 row-start-3' },
  ];

  const handleTableClick = (table: Table) => {
    if (table.status === 'reserved') return;
    setSelectedTable(table.id === selectedTable ? null : table.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTable) {
      alert('Please select an available table from the virtual map.');
      return;
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    // Reset form
    setSelectedTable(null);
    setDate('');
    setTime('');
    setName('');
    setEmail('');
  };

  const activeTableObj = tables.find(t => t.id === selectedTable);

  return (
    <section id="booking" className="py-24 bg-bg-secondary relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-gold font-medium text-sm tracking-widest uppercase flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4 text-gold" />
            Make a Reservation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-text-primary">
            Virtual 3D Table Booking
          </h2>
          <p className="text-text-secondary text-sm max-w-md mx-auto">
            Choose your preferred dining location from our live dining room floor map.
          </p>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Virtual 3D Map (Left) */}
          <div className="lg:col-span-7 bg-bg-primary rounded-3xl border border-border-custom p-6 md:p-8 flex flex-col items-center">
            <h3 className="font-serif text-xl font-bold text-text-primary mb-2 self-start flex items-center gap-2">
              <Compass className="w-5 h-5 text-gold" />
              Dining Room Floor Plan
            </h3>
            <p className="text-text-secondary text-xs mb-8 self-start text-left">
              Drag/move your cursor over the tables. Muted gray/red tables are reserved, glassmorphic green/white are available, gold is your selection.
            </p>

            {/* Live Legend */}
            <div className="flex gap-6 justify-center flex-wrap mb-8 text-xs font-semibold text-text-secondary">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-bg-secondary border border-border-custom" />
                Available
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-red-500/20 border border-red-500/40" />
                Reserved
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-gold border border-gold" />
                Selected
              </div>
            </div>

            {/* 3D Container */}
            <div className="w-full aspect-[4/3] max-w-[500px] flex items-center justify-center relative p-8 perspective-1000 overflow-visible">
              
              {/* The 3D Floor Grid */}
              <div 
                className="w-full h-full border border-gold/10 rounded-2xl bg-bg-secondary/40 shadow-inner grid grid-cols-5 grid-rows-5 gap-3 p-6"
                style={{ 
                  transform: 'rotateX(45deg) rotateZ(-15deg)', 
                  transformStyle: 'preserve-3d',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)'
                }}
              >
                {/* Dining room background details inside 3D floor */}
                <div className="col-start-1 col-end-6 row-start-1 flex items-center justify-center border-b border-border-custom pb-2 text-[10px] tracking-widest text-text-secondary uppercase select-none opacity-40">
                  Entrance & Lobby
                </div>
                
                {/* Tables rendering */}
                {tables.map((table) => {
                  const isSelected = selectedTable === table.id;
                  const isReserved = table.status === 'reserved';
                  
                  return (
                    <button
                      key={table.id}
                      type="button"
                      onClick={() => handleTableClick(table)}
                      className={`relative rounded-xl flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                        isReserved 
                          ? 'bg-red-500/10 border border-red-500/30 text-red-500/60 cursor-not-allowed'
                          : isSelected
                            ? 'bg-gold text-bg-primary border border-gold shadow-lg shadow-gold/30 scale-110'
                            : 'bg-bg-primary hover:bg-gold-glow hover:border-gold/50 border border-border-custom text-text-primary'
                      }`}
                      style={{ 
                        transform: 'translateZ(15px)',
                        transformStyle: 'preserve-3d',
                        height: table.seats > 4 ? '70px' : '55px',
                        width: table.seats > 4 ? '70px' : '55px',
                        margin: 'auto'
                      }}
                      title={`${table.name}: ${table.seats} seats - ${table.description}`}
                      disabled={isReserved}
                    >
                      {/* Table Top Shadow effect to enhance 3D */}
                      <span className="absolute inset-0 rounded-xl opacity-20 bg-black/10 translate-y-1 translate-x-1 -z-10" />
                      
                      <span className="font-serif text-sm font-bold">{table.id}</span>
                      <span className="text-[9px] opacity-75">{table.seats}p</span>

                      {/* Floating Indicator */}
                      {isSelected && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-gold border border-bg-primary"></span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected table details banner */}
            <div className="w-full mt-8 p-4 rounded-xl border border-border-custom bg-bg-secondary text-left flex gap-4 items-center">
              <div className="p-3 rounded-lg bg-gold/10 text-gold h-fit">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-text-primary text-sm">
                  {activeTableObj ? `Selected Table ${activeTableObj.id}` : 'Select a Table'}
                </h4>
                <p className="text-xs text-text-secondary mt-0.5">
                  {activeTableObj ? `${activeTableObj.seats} Seats — ${activeTableObj.description}` : 'Click on an available table in the 3D map above.'}
                </p>
              </div>
            </div>

          </div>

          {/* Form (Right) */}
          <div className="lg:col-span-5 bg-bg-primary rounded-3xl border border-border-custom p-6 md:p-8">
            <h3 className="font-serif text-xl font-bold text-text-primary mb-6 text-left">
              Reservation Details
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Dining Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-border-custom bg-bg-secondary text-text-primary text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Dining Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-border-custom bg-bg-secondary text-text-primary text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-border-custom bg-bg-secondary text-text-primary text-sm focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jean Dupont"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border-custom bg-bg-secondary text-text-primary text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="jean.dupont@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border-custom bg-bg-secondary text-text-primary text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gold text-bg-primary font-bold hover:bg-gold-hover hover:shadow-lg hover:shadow-gold-glow transition-all duration-300 tracking-wider uppercase text-xs mt-4 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                Confirm Live Reservation
              </button>

            </form>
          </div>

        </div>

      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-bg-primary border border-gold/30 rounded-3xl max-w-md w-full p-8 shadow-2xl z-10 relative overflow-hidden text-center"
            >
              {/* Confetti decoration effect */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gold" />
              
              <button
                type="button"
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-text-secondary hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>

              <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
              
              <h3 className="font-serif text-2xl font-black text-text-primary mb-2">
                Booking Confirmed!
              </h3>
              
              <p className="text-text-secondary text-sm mb-6">
                Thank you, {name}. Your table is successfully reserved at The Star. A confirmation email has been sent.
              </p>

              {/* Reservation Receipt details */}
              <div className="bg-bg-secondary rounded-2xl p-5 border border-border-custom text-left space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Selected Spot:</span>
                  <span className="font-bold text-gold">Table {selectedTable}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Guests:</span>
                  <span className="font-bold text-text-primary">{guests} Guests</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Date:</span>
                  <span className="font-bold text-text-primary">{date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Time:</span>
                  <span className="font-bold text-text-primary">{time}</span>
                </div>
                <div className="border-t border-border-custom pt-3 text-[10px] text-text-secondary text-center leading-snug">
                  {activeTableObj?.description}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="w-full py-3 rounded-full bg-gold text-bg-primary font-bold hover:bg-gold-hover transition-colors text-sm"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
