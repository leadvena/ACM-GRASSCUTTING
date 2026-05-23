import { Calculator, PhoneCall } from 'lucide-react';

export function Contact() {
  return (
    <section id="quote" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Copy & Direct Contact */}
        <div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase tracking-tight text-acm-dark mb-6">
            Get Your Free Quote Today
          </h2>
          <p className="text-xl text-zinc-700 font-medium mb-10 max-w-lg">
            No job is too big or too small. Fill out the form or give us a ring directly. We usually respond within the same day.
          </p>
          
          <div className="bg-white p-8 border-l-8 border-acm-lime shadow-lg rounded">
            <h3 className="uppercase font-bold text-zinc-500 mb-2 tracking-widest text-sm">Call Us Directly</h3>
            <a 
              href="tel:07836658695" 
              className="group flex items-center gap-4 text-3xl sm:text-4xl font-black text-zinc-900 hover:text-acm-dark transition-colors"
            >
              <PhoneCall className="w-8 h-8 sm:w-10 sm:h-10 text-acm-lime group-hover:animate-bounce" />
              07836 658695
            </a>
            <p className="mt-4 font-bold text-lg text-zinc-800">
              WhatsApp available at the same number.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-zinc-900 text-white p-8 sm:p-10 shadow-2xl border-t-8 border-acm-yellow rounded">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold uppercase mb-2 text-zinc-400">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-zinc-800 border-2 border-zinc-700 rounded p-4 text-white focus:border-acm-lime focus:outline-none transition-colors"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold uppercase mb-2 text-zinc-400">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full bg-zinc-800 border-2 border-zinc-700 rounded p-4 text-white focus:border-acm-lime focus:outline-none transition-colors"
                  placeholder="07..."
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="service" className="block text-sm font-bold uppercase mb-2 text-zinc-400">Service Needed</label>
              <select 
                id="service" 
                className="w-full bg-zinc-800 border-2 border-zinc-700 rounded p-4 text-white focus:border-acm-lime focus:outline-none transition-colors appearance-none"
                required
              >
                <option value="">Select a service...</option>
                <option value="Grass Cutting">Grass Cutting</option>
                <option value="Hedge Trimming">Hedge Trimming</option>
                <option value="Rubbish Removal">Rubbish Removal</option>
                <option value="Power Washing">Power Washing</option>
                <option value="Gutter Cleaning">Gutter Cleaning</option>
                <option value="Multiple/Other">Multiple/Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-bold uppercase mb-2 text-zinc-400">Message (Optional)</label>
              <textarea 
                id="message" 
                rows={4}
                className="w-full bg-zinc-800 border-2 border-zinc-700 rounded p-4 text-white focus:border-acm-lime focus:outline-none transition-colors"
                placeholder="Tell us a bit about what needs doing..."
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-acm-yellow hover:bg-yellow-400 text-black p-4 text-xl font-black uppercase rounded transition-colors"
            >
              Request a Free Quote
              <Calculator className="w-6 h-6" />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
