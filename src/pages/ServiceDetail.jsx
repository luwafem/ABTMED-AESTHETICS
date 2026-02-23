import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { servicesData, siteConfig } from '../config/siteConfig';
import { CalendlyButton } from '../components/CalendlyButton';
import { SEO } from '../components/SEO';
import { ArrowLeft } from 'lucide-react';

export const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = servicesData.find(s => s.id === serviceId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-serif text-3xl text-white mb-6 italic">Enquiry Lost</h2>
        <Link to="/" className="text-gold uppercase tracking-[0.4em] text-[10px] border-b border-gold/30 pb-2">Return to the Sanctuary</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] min-h-screen">
      <SEO title={`${service.title} | Signature Suite`} description={service.shortDesc} />
      
      <div className="flex flex-col lg:flex-row">
        {/* 1. Immersive Visual Sidebar */}
        {/* Added lg:top-0 but internal padding to the link container to respect the header */}
        <div className="relative w-full h-[60vh] lg:w-1/2 lg:h-screen lg:sticky lg:top-0 overflow-hidden bg-stone-900 border-b lg:border-b-0 lg:border-r border-white/5">
          
          {/* Back Navigation - Shifted down on Desktop to avoid overlap with fixed Header */}
          <Link 
            to="/#services" 
            className="absolute top-24 left-6 lg:top-32 lg:left-12 z-20 flex items-center gap-4 text-white/70 hover:text-gold transition-colors group"
          >
            <div className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold transition-all bg-black/40 backdrop-blur-md">
              <ArrowLeft size={16} strokeWidth={1.5} />
            </div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">The Suite</span>
          </Link>

          {service.image ? (
            <div className="w-full h-full relative">
               {/* Dark overlay at top for UI readability under the Header */}
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent z-10 hidden lg:block" />
              
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover grayscale-[20%] lg:grayscale-[40%] hover:grayscale-0 transition-all duration-[2s]" 
              />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center italic font-serif text-gold/20 text-2xl lg:text-4xl uppercase tracking-widest px-10 text-center">
              {service.title}
            </div>
          )}
          
          <div className="absolute bottom-12 left-12 z-10 hidden lg:block">
             <p className="text-white/20 text-[10px] uppercase tracking-[0.8em] font-bold rotate-90 origin-left translate-x-4">
               Clinical Standard
             </p>
          </div>
        </div>

        {/* 2. Content Area */}
        {/* Increased padding-top (lg:pt-48) to push content below the fixed navigation */}
        <div className="w-full lg:w-1/2 px-6 py-16 lg:px-24 lg:pt-48 lg:pb-32 bg-[#050505]">
          <div className="max-w-xl mx-auto lg:mx-0">
            
            <div className="flex items-center gap-4 lg:gap-6 mb-10 lg:mb-14">
              <span className="text-gold text-[9px] lg:text-[10px] uppercase tracking-[0.4em] font-bold">Signature Service</span>
              <div className="h-px flex-1 lg:flex-none lg:w-12 bg-white/10"></div>
              <span className="text-stone-500 text-[9px] lg:text-[10px] uppercase tracking-[0.4em] whitespace-nowrap font-mono">{service.duration}</span>
            </div>

            <h1 className="font-serif text-5xl lg:text-8xl text-white mb-10 lg:mb-14 leading-[0.95]">
              {service.title.split(' ').map((word, i) => i === 1 ? (
                <span key={i} className="italic text-stone-500 block lg:mt-2">{word}</span>
              ) : (
                <span key={i} className="block">{word}</span>
              ))}
            </h1>

            <div className="space-y-8 text-stone-400 font-light text-lg lg:text-xl leading-relaxed mb-16 lg:mb-20">
              <p className="first-letter:text-5xl lg:first-letter:text-6xl first-letter:font-serif first-letter:text-gold first-letter:mr-3 first-letter:float-left first-letter:leading-none">
                {service.fullDesc}
              </p>
            </div>

            {/* Outcomes Grid */}
            <div className="border-t border-white/5 pt-12 mb-16 lg:mb-24">
              <h3 className="text-white font-serif text-2xl italic mb-10">Expected Outcomes</h3>
              <div className="grid grid-cols-1 gap-8">
                {service.benefits?.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-6 group">
                    <span className="text-gold/40 text-xs font-mono mt-1 group-hover:text-gold transition-colors">0{i + 1}</span>
                    <p className="text-stone-400 group-hover:text-white transition-colors duration-500 tracking-wide text-base lg:text-lg">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking HUD */}
            <div className="bg-[#080808] border border-white/5 p-8 lg:p-12 space-y-10 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-gold/20"></div>

              <div className="flex flex-row justify-between items-end border-b border-white/5 pb-8">
                <div>
                  <p className="text-gold text-[9px] uppercase tracking-[0.5em] font-bold mb-3">Investment</p>
                  <p className="text-white font-serif text-3xl italic">{service.priceRange}</p>
                </div>
                <div className="text-right">
                   <p className="text-stone-600 text-[9px] uppercase tracking-[0.3em] font-bold mb-3">Ikoyi Suite</p>
                   <p className="text-white text-[10px] tracking-widest uppercase font-mono">Protocol V.04</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-5">
                <CalendlyButton 
                  url={service.bookingUrl} 
                  className="w-full !bg-white !text-black !rounded-none !py-6 uppercase tracking-[0.3em] text-[10px] font-bold hover:!bg-gold transition-all" 
                />
                
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hi, I'm interested in the ${service.title} service.`)}`}
                  target="_blank"
                  rel="noopener"
                  className="w-full border border-white/10 flex items-center justify-center py-6 uppercase tracking-[0.3em] text-[10px] font-bold text-white hover:bg-white hover:text-black transition-all"
                >
                  Concierge
                </a>
              </div>
            </div>
            
            <p className="mt-12 text-center text-stone-600 text-[10px] uppercase tracking-[0.4em] font-light italic">
              Prior consultation is mandatory for all new clients.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};