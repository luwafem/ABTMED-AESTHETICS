import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { Instagram, Facebook, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container-custom">
        {/* Top Tier: Big Brand Statement */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
          <div className="max-w-xl">
            <h3 className="font-serif text-6xl md:text-8xl tracking-tighter mb-8 leading-none">
              {siteConfig.companyName}<span className="text-gold">.</span>
            </h3>
            <p className="text-stone-500 font-light text-lg md:text-xl leading-relaxed italic">
              "Refining the essence of individual grace through clinical mastery."
            </p>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.5em] font-bold text-stone-500 hover:text-gold transition-colors duration-500"
          >
            Back to Top
            <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold group-hover:-translate-y-2 transition-all duration-500">
              <ArrowUp size={16} strokeWidth={1} />
            </div>
          </button>
        </div>

        {/* Middle Tier: The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-stone-400 hover:text-white transition-colors tracking-wide">The Sanctuary</Link></li>
              <li><a href="#services" className="text-stone-400 hover:text-white transition-colors tracking-wide">Signature Suite</a></li>
              <li><a href="#about" className="text-stone-400 hover:text-white transition-colors tracking-wide">Our Philosophy</a></li>
              <li><a href="#contact" className="text-stone-400 hover:text-white transition-colors tracking-wide">Private Concierge</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-8">Contact</h4>
            <ul className="space-y-4 text-stone-400">
              <li className="font-light">{siteConfig.address}</li>
              <li className="font-light">{siteConfig.phone}</li>
              <li className="font-medium text-white/60 text-xs tracking-[0.2em]">{siteConfig.email}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-8">Discretion</h4>
            <p className="text-stone-500 text-sm leading-relaxed font-light">
              strictly by appointment. <br />
              All consultations are private <br />
              and individualized.
            </p>
          </div>

          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-8">Follow</h4>
            <div className="flex gap-6">
              <a href={siteConfig.social.instagram} className="h-12 w-12 flex items-center justify-center border border-white/5 hover:border-gold hover:text-gold transition-all duration-500 rounded-none">
                <Instagram size={20} strokeWidth={1} />
              </a>
              <a href={siteConfig.social.facebook} className="h-12 w-12 flex items-center justify-center border border-white/5 hover:border-gold hover:text-gold transition-all duration-500 rounded-none">
                <Facebook size={20} strokeWidth={1} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Tier: Legal & Copyright */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-stone-600">
            © {new Date().getFullYear()} {siteConfig.companyName}. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] text-stone-600">
            <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};