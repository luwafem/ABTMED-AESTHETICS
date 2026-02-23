import { SEO } from '../components/SEO';
import { ContactForm } from '../components/ContactForm';
import { siteConfig } from '../config/siteConfig';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="bg-[#050505] min-h-screen text-white">
      <SEO title="Private Concierge" description="Secure your consultation at our private Ikoyi suite." />
      
      {/* 1. Page Header */}
      <section className="pt-32 pb-16 lg:pt-48 lg:pb-24 border-b border-white/5">
        <div className="container-custom">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-gold"></div>
            <span className="text-gold uppercase tracking-[0.6em] text-[10px] font-bold">
              Access Protocol
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl font-serif mb-8">
            Liaise with the <br /> 
            <span className="italic font-light text-stone-500">Sanctuary</span>
          </h1>
          <p className="text-stone-500 font-light text-lg max-w-2xl leading-relaxed">
            Every transformation begins with a dialogue. Our Ikoyi suite operates on an invitation-only basis to ensure total discretion and absolute focus on your clinical objectives.
          </p>
        </div>
      </section>

      <section className="container-custom py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          
          {/* Left: Contact Meta Data */}
          <div className="space-y-20">
            <div>
              <h2 className="text-gold text-[10px] uppercase tracking-[0.5em] font-bold mb-12 flex items-center gap-4">
                <span>01. Coordinates</span>
                <div className="h-px flex-1 bg-white/5"></div>
              </h2>
              
              <div className="grid gap-12 sm:grid-cols-2">
                <div className="group">
                  <div className="flex items-center gap-3 mb-4 opacity-40 group-hover:opacity-100 transition-opacity">
                    <MapPin size={14} className="text-gold" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Location</span>
                  </div>
                  <p className="text-stone-400 font-light leading-relaxed group-hover:text-white transition-colors">
                    {siteConfig.address} <br /> Lagos, Nigeria
                  </p>
                </div>

                <div className="group">
                  <div className="flex items-center gap-3 mb-4 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Mail size={14} className="text-gold" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Digital</span>
                  </div>
                  <p className="text-stone-400 font-light leading-relaxed group-hover:text-white transition-colors">
                    {siteConfig.email}
                  </p>
                </div>

                <div className="group">
                  <div className="flex items-center gap-3 mb-4 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Phone size={14} className="text-gold" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Inquiries</span>
                  </div>
                  <p className="text-stone-400 font-light leading-relaxed group-hover:text-white transition-colors">
                    {siteConfig.phone}
                  </p>
                </div>

                <div className="group">
                  <div className="flex items-center gap-3 mb-4 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Clock size={14} className="text-gold" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Standard Hours</span>
                  </div>
                  <p className="text-stone-400 font-light leading-relaxed group-hover:text-white transition-colors text-sm uppercase tracking-tighter">
                    Mon—Fri: 09:00—18:00 <br /> Sat: 10:00—16:00
                  </p>
                </div>
              </div>
            </div>

            {/* Instant Concierge Box */}
            <div className="relative p-1 border border-white/10 bg-white/[0.02]">
              <div className="p-8 border border-white/10 bg-black flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                  <h3 className="text-white font-serif text-xl italic mb-2">Priority Concierge</h3>
                  <p className="text-stone-500 text-sm font-light">Direct encrypted channel for immediate scheduling.</p>
                </div>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to book a private consultation.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto bg-white text-black px-8 py-4 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-gold transition-all text-center"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: The Form HUD */}
          <div className="relative">
            <div className="absolute -top-12 left-0">
               <h2 className="text-gold text-[10px] uppercase tracking-[0.5em] font-bold flex items-center gap-4">
                  <span>02. Transmission</span>
                </h2>
            </div>
            <div className="bg-[#080808] border border-white/5 p-8 md:p-12 shadow-2xl">
              <ContactForm />
            </div>
            
            {/* HUD Corner Decor */}
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b border-r border-gold/30 pointer-events-none"></div>
          </div>
        </div>
      </section>
    </div>
  );
};