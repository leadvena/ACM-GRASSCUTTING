import { Phone, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

export function Hero() {
  return (
    <section className="relative bg-acm-dark text-white pt-6 pb-20 px-4 sm:px-6 lg:px-8 border-b-8 border-acm-lime overflow-hidden">
      {/* Background Image & Texture overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=2000" 
          alt="Freshly cut lawn" 
          className="w-full h-full object-cover mix-blend-overlay opacity-30"
        />
      </div>
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
        aria-hidden="true"
      />
      
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center sm:items-start text-center sm:text-left">
        <Logo />
        
        <div className="mt-16 max-w-3xl">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tight leading-tight">
            Belfast's Most <span className="text-acm-lime">Reliable</span> Garden & Rubbish Removal Team
          </h1>
          
          <p className="mt-6 text-xl sm:text-2xl font-bold text-zinc-200">
            Available 7 Days a Week &middot; 2-Man Team &middot; Covering All of Belfast
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href="tel:07836658695"
              className="inline-flex items-center justify-center gap-2 bg-acm-yellow text-black px-8 py-4 text-xl font-bold uppercase rounded hover:bg-yellow-400 transition-colors w-full sm:w-auto"
            >
              <Phone className="w-6 h-6 fill-black" />
              Call Now: 07836 658695
            </a>
            
            <a 
              href="#quote"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-4 border-white text-white px-8 py-4 text-xl font-bold uppercase rounded hover:bg-white hover:text-acm-dark transition-colors w-full sm:w-auto"
            >
              Get a Free Quote
              <ArrowRight className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
