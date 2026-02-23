// src/components/WhatsAppButton.jsx
import { MessageSquare } from 'lucide-react'; 
import { siteConfig } from '../config/siteConfig';

export const WhatsAppButton = () => {
  const message = encodeURIComponent('Hello, I would like to book a private consultation at Lagos Aesthetics.');
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-50 flex flex-col items-end group">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center"
        aria-label="Direct Concierge Line"
      >
        {/* Floating Label: Matches the font-serif/italic style of the Hero */}
        <div className="mr-6 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-4 group-hover:translate-x-0 hidden md:block">
           <p className="text-white font-serif italic text-lg leading-none">Private Concierge</p>
           <p className="text-gold text-[8px] uppercase tracking-[0.4em] font-bold text-right mt-1">Available Now</p>
        </div>

        {/* The Action Box: Minimalist, Square, and Gold-Framed */}
        <div className="relative h-14 w-14 md:h-16 md:w-16 bg-black border border-white/10 flex items-center justify-center transition-all duration-700 group-hover:border-gold group-hover:bg-[#0a0a0a] shadow-2xl">
          
          {/* Viewfinder corner accents to match the "Precision" theme */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <MessageSquare 
            size={20} 
            strokeWidth={1.2} 
            className="text-white group-hover:text-gold transition-colors duration-500" 
          />
          
          {/* Live Status Pulse */}
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full animate-pulse shadow-[0_0_15px_rgba(212,175,55,0.6)] border-2 border-black"></div>
        </div>
      </a>

      {/* Aesthetic Metadata: Matches the "Vertical Brand Mark" in the Hero */}
      <div className="mt-4 hidden md:block overflow-hidden">
        <p className="text-[8px] text-white/20 uppercase tracking-[0.5em] font-bold rotate-0 origin-right transition-transform duration-700 group-hover:text-white/40">
          Secure Channel // {siteConfig.companyName}
        </p>
      </div>
    </div>
  );
};