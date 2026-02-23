import { Link } from 'react-router-dom';
import { servicesData, siteConfig } from '../config/siteConfig';
import { ServiceCard } from '../components/ServiceCard';
import { ContactForm } from '../components/ContactForm';
import { CalendlyButton } from '../components/CalendlyButton';
import { SEO } from '../components/SEO';

export const Home = () => {
  return (
    <div className="bg-[#050505] text-white selection:bg-gold selection:text-black">
      <SEO title="Bespoke Body Aesthetics | Sculpting the Silhouette" />
      
      {/* 1. Cinematic Hero: The Body as Sculpture */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={siteConfig.assets.heroImage} 
            alt="Anatomy and Art" 
            className="w-full h-full object-cover  opacity-60 scale-105 animate-[ken-burns_20s_ease_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
        </div>

        <div className="container-custom relative z-10 px-6">
          <div className="max-w-5xl">
            <div className="flex items-center gap-4 mb-8 animate-fade-in">
               
               <span className="text-gold uppercase tracking-[0.6em] text-[10px] md:text-xs font-bold">
                 Ikoyi
               </span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-serif text-white leading-[0.9] mb-10">
              Sculpting <br /> 
              <span className="italic font-light text-stone-400">The Silhouette</span>
            </h1>
            
            <p className="text-base md:text-lg text-stone-400 mb-12 max-w-md font-light leading-relaxed tracking-wide">
              Advanced body aesthetics merging clinical precision with the grace of human anatomy. We don't just treat; we refine.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start gap-8">
              <CalendlyButton className="!bg-gold !text-black !px-16 !py-6 !font-bold hover:!bg-white transition-all duration-700 !rounded-none tracking-[0.2em] text-[10px] uppercase shadow-2xl" />
              <a href="#services" className="group flex items-center gap-6 py-6">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white group-hover:text-gold transition-colors">Explore Services</span>
                <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold transition-all">
                   <div className="w-1 h-1 bg-gold rounded-full"></div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Vertical Brand Mark */}
        <div className="absolute right-12 bottom-24 hidden lg:block">
           <p className="text-white/10 text-[10px] uppercase tracking-[1em] rotate-90 origin-right font-bold">
             Est. MMXXIV • Lagos
           </p>
        </div>
      </section>

      {/* 2. The Body Gallery (Horizontal Scroll/Grid) */}
      <section id="services" className="bg-[#050505] py-32 lg:py-48 border-t border-white/5">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row justify-between items-baseline mb-32 gap-12">
            <div className="max-w-2xl">
               <h2 className="text-4xl md:text-7xl font-serif text-white mb-6">Signature <br/><span className="italic text-stone-500">Body Suite</span></h2>
               <div className="h-1 w-24 bg-gold"></div>
            </div>
            <p className="text-stone-500 font-light text-lg max-w-sm leading-relaxed">
              Our protocols are engineered for high-performance results. From non-invasive contouring to skin regeneration.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
            {servicesData.map((service, index) => (
              <div key={service.id} className={index === 1 ? 'lg:-translate-y-16 transition-transform' : ''}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Clinical Standard (Split-Section) */}
      <section className="relative py-32 lg:py-0 bg-[#0a0a0a] overflow-hidden">
         <div className="flex flex-col lg:flex-row items-center">
            <div className="w-full lg:w-1/2 h-[60vh] lg:h-screen">
               <img 
                 src={siteConfig.assets.aboutImage} 
                 className="w-full h-full object-cover " 
                 alt="Clinical Precision" 
               />
            </div>
            <div className="w-full lg:w-1/2 px-6 py-20 lg:p-24 lg:p-32">
               <span className="text-gold text-[10px] uppercase tracking-[0.5em] font-bold block mb-8">The Ethos</span>
               <h3 className="text-4xl md:text-6xl font-serif text-white mb-10 leading-tight">
                 Medical Rigor <br/> Meets <span className="italic text-stone-500">Artistic Vision</span>
               </h3>
               <div className="space-y-8 text-stone-400 text-lg font-light leading-relaxed max-w-lg">
                 <p>
                   Body aesthetics require a profound understanding of three-dimensional form. At <span className="text-white">{siteConfig.companyName}</span>, we utilize cutting-edge neurotoxins and dermal bio-stimulators to create harmony between your skin and your shape.
                 </p>
                 <p className="italic">
                   "We do not change who you are; we reveal the most refined version of your natural frame."
                 </p>
                 <Link to="/about" className="inline-block border-b border-gold/30 pb-2 text-gold text-xs uppercase tracking-[0.4em] font-bold hover:border-gold transition-all">
                    Discover Our Methodology
                 </Link>
               </div>
            </div>
         </div>
      </section>

      {/* 4. The Private Concierge (Contact) */}
      <section id="contact" className="py-32 lg:py-48 bg-[#050505]">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto border border-white/5 bg-[#080808] p-8 md:p-24 relative shadow-2xl">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
            
            <div className="grid lg:grid-cols-2 gap-24 relative z-10">
              <div>
                <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Begin Your <br/><span className="italic text-gold">Transformation</span></h2>
                <p className="text-stone-500 font-light text-lg mb-16 leading-relaxed">
                  Every journey begins with a private assessment. Consultations are conducted in our secure Ikoyi suite to ensure total anonymity and dedicated attention.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                   <div>
                     <p className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Location</p>
                     <p className="text-white font-light">{siteConfig.address}</p>
                   </div>
                   <div>
                     <p className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Inquiries</p>
                     <p className="text-white font-light">{siteConfig.phone}</p>
                   </div>
                </div>
              </div>
              
              <div className="bg-black/40 p-1 border border-white/5 backdrop-blur-sm">
                 <div className="p-8 md:p-12 border border-white/5 bg-[#050505]">
                    <ContactForm />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};