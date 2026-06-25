import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Booking } from './components/Booking';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary overflow-x-hidden selection:bg-gold/30 selection:text-text-primary">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <About />
          <Menu />
          <Booking />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;

