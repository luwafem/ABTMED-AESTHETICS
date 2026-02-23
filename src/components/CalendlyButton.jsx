// src/components/CalendlyButton.jsx
import { Calendar } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const CalendlyButton = ({ className = '', url }) => {
  const handleClick = () => {
    // Uses the passed service-specific URL or the default from siteConfig
    const bookingUrl = url || siteConfig.calendlyUrl;
    window.open(bookingUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleClick}
      className={`group relative overflow-hidden transition-all duration-700 ${className}`}
    >
      {/* Cinematic Slide Background */}
      <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
      
      <div className="relative z-10 flex items-center justify-center gap-3">
        <Calendar 
          size={14} 
          strokeWidth={1.5} 
          className="group-hover:text-black transition-colors duration-500" 
        />
        <span className="group-hover:text-black transition-colors duration-500">
          Secure Appointment
        </span>
      </div>
    </button>
  );
};