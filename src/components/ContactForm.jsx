import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export const ContactForm = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    
    try {
      const response = await fetch(siteConfig.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' },
      });
      if (response.ok) {
        setStatus('success');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
    setLoading(false);
  };

  // Aesthetic Classes: Transparent, borderless-first, elegant focus
  const inputClasses = "w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-stone-700 focus:outline-none focus:border-gold transition-all duration-700 font-light text-lg";
  const labelClasses = "text-[10px] uppercase tracking-[0.5em] text-stone-500 font-bold block mb-1 group-focus-within:text-gold transition-colors duration-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
        <div className="group">
          <label htmlFor="name" className={labelClasses}>Full Name</label>
          <input 
            type="text" 
            name="name" 
            id="name" 
            placeholder="Identity"
            required 
            className={inputClasses} 
          />
        </div>
        <div className="group">
          <label htmlFor="email" className={labelClasses}>Email Address</label>
          <input 
            type="email" 
            name="email" 
            id="email" 
            placeholder="Direct Contact"
            required 
            className={inputClasses} 
          />
        </div>
      </div>

      <div className="group">
        <label htmlFor="service" className={labelClasses}>Desired Protocol</label>
        <div className="relative">
          <select name="service" id="service" className={inputClasses + " cursor-pointer appearance-none uppercase text-sm tracking-widest"}>
            <option className="bg-black" value="">Select Interest</option>
            <option className="bg-black" value="Neurotoxins">Facial Architecture</option>
            <option className="bg-black" value="Body">Silhouette Sculpting</option>
            <option className="bg-black" value="Skin">Dermal Regeneration</option>
            <option className="bg-black" value="Wellness">Wellness Suite</option>
          </select>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
             <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="group">
        <label htmlFor="message" className={labelClasses}>Notes on Transformation</label>
        <textarea 
          name="message" 
          id="message" 
          rows="2" 
          placeholder="How can we refine your natural frame?"
          required 
          className={inputClasses + " resize-none"}
        ></textarea>
      </div>

      <div className="pt-8 flex flex-col items-center gap-6">
        <button
          type="submit"
          disabled={loading}
          className="group relative w-full border border-white/10 text-white py-6 px-10 overflow-hidden transition-all duration-700 hover:border-gold"
        >
          {/* Subtle gold slide-up background */}
          <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out"></div>
          
          <span className="relative z-10 text-[10px] uppercase tracking-[0.5em] font-bold group-hover:text-black transition-colors duration-700">
            {loading ? 'Submitting...' : 'Send Inquiry'}
          </span>
        </button>
        
        <p className="text-[9px] text-stone-600 uppercase tracking-[0.3em] italic">
          Total Confidentiality Guaranteed
        </p>
      </div>

      {/* Clean, minimalist status messages */}
      {status === 'success' && (
        <div className="animate-fade-in text-center py-6 border-t border-gold/20">
            <p className="text-gold text-[10px] uppercase tracking-[0.5em] italic font-serif">
              Inquiry Logged. A consultant will reach out.
            </p>
        </div>
      )}
      
      {status === 'error' && (
        <p className="text-red-400 text-[10px] uppercase tracking-[0.4em] text-center">
          Connection failed. Please contact us via WhatsApp.
        </p>
      )}
    </form>
  );
};