import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { CalendlyButton } from './CalendlyButton';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for transparent-to-black transition
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyles = ({ isActive }) => 
    `text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-500 hover:text-gold ${
      isActive ? 'text-gold' : 'text-white'
    }`;

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        scrolled ? 'bg-black/90 backdrop-blur-lg py-4 border-b border-white/5' : 'bg-transparent py-8'
      }`}
    >
      <nav className="container-custom flex items-center justify-between">
        {/* Logo / Brand */}
        <Link 
          to="/" 
          className="font-serif text-xl md:text-2xl tracking-tighter text-white hover:text-gold transition-colors duration-500"
        >
          {siteConfig.companyName}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          <NavLink to="/" className={navStyles}>Home</NavLink>
          {/* Services remains an anchor to homepage section */}
          <Link to="/#services" className="text-[11px] uppercase tracking-[0.3em] font-bold text-white hover:text-gold transition-all duration-500">
            Services
          </Link>
          <NavLink to="/about" className={navStyles}>About</NavLink>
          <NavLink to="/contact" className={navStyles}>Contact</NavLink>
          
          <div className="h-8 w-px bg-white/10 mx-2"></div>
          
          <CalendlyButton className="!bg-transparent !border !border-gold !text-gold hover:!bg-gold hover:!text-black transition-all duration-500 !px-6 !py-2 !text-[10px] uppercase tracking-widest font-bold" />
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white hover:text-gold transition-colors" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
        </button>
      </nav>

      {/* Full-Screen Mobile Portal */}
      <div className={`fixed inset-0 bg-black transition-all duration-700 ease-in-out z-[-1] md:hidden ${
        mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col items-center justify-center h-full space-y-10">
          <span className="text-gold text-[10px] uppercase tracking-[0.5em] mb-4">Navigation</span>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-serif text-white hover:italic hover:text-gold">
            Home
          </Link>
          <Link to="/#services" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-serif text-white hover:italic hover:text-gold">
            Services
          </Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-serif text-white hover:italic hover:text-gold">
            About
          </Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-serif text-white hover:italic hover:text-gold">
            Contact
          </Link>
          
          <div className="pt-10">
            <CalendlyButton className="!bg-gold !text-black !px-12 !py-5 !rounded-none uppercase tracking-[0.2em] text-xs font-bold" />
          </div>
        </div>
      </div>
    </header>
  );
};