import { Link } from 'react-router-dom';

export const ServiceCard = ({ service }) => {
  return (
    <div className="group bg-transparent transition-all duration-1000">
       <Link
          to={`/service/${service.id}`}
          
        >

      {/* 1. The Canvas: Biological Focus */}
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-900 border border-white/5 shadow-2xl transition-all duration-700">
        {service.image ? (
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover grayscale-[40%] brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-[2.5s] ease-out" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#080808]">
            <span className="font-serif italic text-xl opacity-20 text-gold tracking-widest uppercase">Anatomical Form</span>
          </div>
        )}
        
        {/* Subtle Brand Tag */}
        <div className="absolute top-6 left-6 z-10">
          <span className="text-white/40 text-[9px] font-bold tracking-[0.4em] uppercase group-hover:text-gold transition-colors duration-500">
            Clinical Aesthetics
          </span>
        </div>

        {/* Gradient Overlay: Deep shadow for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-700" />
        
        {/* Floating Price: Minimal Label Style */}
        <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 translate-y-2 opacity-100 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
          <p className="text-gold font-serif italic text-xl md:text-2xl drop-shadow-md">{service.priceRange}</p>
          <div className="h-px w-0 bg-gold group-hover:w-full transition-all duration-1000 delay-300"></div>
        </div>

        {/* Duration Badge */}
        <div className="absolute top-6 right-6 border border-white/20 bg-black/40 backdrop-blur-md px-3 py-1">
            <span className="text-[9px] text-white/80 uppercase tracking-[0.3em] font-medium">{service.duration}</span>
        </div>
      </div>

      {/* 2. Content Area */}
      <div className="py-8 border-x border-b border-transparent group-hover:border-white/5 px-0 group-hover:px-4 transition-all duration-500">
        <div className="mb-4">
          <span className="text-gold text-[9px] uppercase tracking-[0.6em] font-bold block mb-3">
            Signature Service
          </span>
          <h3 className="font-serif text-3xl text-white leading-none tracking-tight transition-colors duration-500 group-hover:text-white">
            {service.title}
          </h3>
        </div>
        
        <p className="text-stone-500 font-light text-sm leading-relaxed mb-8 max-w-sm line-clamp-3 group-hover:text-stone-300 transition-colors">
          {service.shortDesc}
        </p>

        {/* 3. The Call to Action */}
        <Link
          to={`/service/${service.id}`}
          className="relative inline-flex items-center overflow-hidden py-2 group/link"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white transition-transform duration-500 group-hover/link:translate-x-1">
            Explore Service
          </span>
          <div className="ml-4 h-[1px] w-8 bg-gold/50 group-hover/link:w-16 group-hover/link:bg-gold transition-all duration-700"></div>
          
          {/* Subtle Hover Underline */}
          <div className="absolute -bottom-1 left-0 w-full h-[1px] bg-gold scale-x-0 group-hover/link:scale-x-100 transition-transform duration-500 origin-left"></div>
        </Link>
      </div>
      </Link>
    </div>
  );
};