import { SEO } from '../components/SEO';
import { siteConfig } from '../config/siteConfig';
import { Link } from 'react-router-dom';

export const About = () => {
  return (
    <div className="bg-[#050505] text-white selection:bg-gold selection:text-black min-h-screen">
      <SEO title="Our Methodology" description="The intersection of medical rigor and artistic vision in Ikoyi, Lagos." />
      
      {/* 1. HERO SECTION: The Manifesto */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 border-b border-white/5">
        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-gold"></div>
              <span className="text-gold uppercase tracking-[0.6em] text-[10px] font-bold">
                Methodology & Ethos
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-serif text-white leading-[1.1] mb-12">
              Where Science Meets <br /> 
              <span className="italic font-light text-stone-500">African Elegance</span>
            </h1>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-start">
              <div className="space-y-6 text-stone-400 font-light text-lg leading-relaxed">
                <p>
                  Based in the private enclave of Ikoyi, <span className="text-white">{siteConfig.companyName}</span> is an elite practice where advanced aesthetic medicine is treated as high-performance art. 
                </p>
                <p>
                  Our philosophy is simple: we do not change who you are; we reveal the most refined version of your natural frame. Every treatment begins with an anatomical assessment to ensure harmony between clinical intervention and your unique bone structure.
                </p>
              </div>
              <div className="space-y-6 text-stone-400 font-light text-lg leading-relaxed">
                <p>
                  We utilize only the world’s most exclusive, EU-approved products—Juvederm®, Restylane®, and authentic Botox®—integrated with specialized techniques in thread lifting and post-surgical restoration.
                </p>
                <Link to="/#contact" className="inline-block border-b border-gold/30 pb-2 text-gold text-[10px] uppercase tracking-[0.4em] font-bold hover:border-gold transition-all">
                  Request Private Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical HUD Element */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:block">
           <p className="text-white/5 text-[10px] uppercase tracking-[1em] rotate-90 origin-right font-bold whitespace-nowrap">
             Anatomical Precision • {new Date().getFullYear()}
           </p>
        </div>
      </section>

      {/* 2. THE CLINICAL STANDARD (Image & Text Split) */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="flex flex-col lg:flex-row items-stretch">
          <div className="w-full lg:w-1/2 h-[50vh] lg:h-auto overflow-hidden">
            <img 
              src={siteConfig.assets.aboutImage} 
              alt="Clinical Excellence" 
              className="w-full h-full object-cover grayscale opacity-60 hover:opacity-100 transition-opacity duration-1000"
            />
          </div>
          <div className="w-full lg:w-1/2 px-6 py-20 lg:p-32 flex flex-col justify-center">
            <span className="text-stone-500 text-[9px] uppercase tracking-[0.5em] font-bold block mb-8">The Practitioners</span>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-10 leading-tight italic">
              Culturally Attuned <br/>Expertise
            </h3>
            <p className="text-stone-400 text-lg font-light leading-relaxed mb-8 max-w-lg">
              Our team consists of registered practitioners with global training and a specific focus on the beauty ideals of the African silhouette. We understand skin of color, facial symmetry, and the distinct goals of our Nigerian clientele.
            </p>
            <div className="flex items-center gap-6">
               <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
               </div>
               <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">EU-Standard Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE VALUES (The HUD Grid) */}
      <section className="py-32 lg:py-48 bg-[#080808]">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-1px bg-white/5 border border-white/5">
            {[
              {
                id: '01',
                title: 'Medical Rigor',
                desc: 'Treatments are performed in a sterile, clinical environment using only authentic, high-potency pharmaceuticals.'
              },
              {
                id: '02',
                title: 'African Elegance',
                desc: 'We prioritize the "Nigerian Aesthetic"—high-definition contours that remain undetectable to the untrained eye.'
              },
              {
                id: '03',
                title: 'Zero Over-Treatment',
                desc: 'An ethical commitment to preservation. We suggest only what is necessary to maintain your structural integrity.'
              }
            ].map((value) => (
              <div key={value.id} className="bg-[#050505] p-12 lg:p-16 hover:bg-[#0a0a0a] transition-colors duration-700 group">
                <span className="text-gold text-[10px] font-bold tracking-widest block mb-12 opacity-50 group-hover:opacity-100 transition-opacity">
                  PROTOCOL // {value.id}
                </span>
                <h4 className="text-2xl font-serif text-white mb-6 italic">{value.title}</h4>
                <p className="text-stone-500 font-light text-base leading-relaxed group-hover:text-stone-300 transition-colors">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};