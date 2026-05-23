import { Leaf, Scissors, Trash2, Droplets, Home } from 'lucide-react';

const services = [
  {
    title: 'Grass Cutting',
    description: 'Crisp stripes, neat edges, and reliable regular cuts.',
    icon: Leaf,
  },
  {
    title: 'Hedge Trimming',
    description: 'Taming overgrown hedges and reshaping shrubs.',
    icon: Scissors,
  },
  {
    title: 'Rubbish Removal',
    description: 'Fast, responsible waste clearance from any site.',
    icon: Trash2,
  },
  {
    title: 'Power Washing',
    description: 'Blasting grime off patios, driveways, and decks.',
    icon: Droplets,
  },
  {
    title: 'Gutter Cleaning',
    description: 'Clearing blocked gutters to protect your property.',
    icon: Home,
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase tracking-tight text-acm-dark">
            What We Do
          </h2>
          <div className="w-24 h-2 bg-acm-lime mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div 
                key={idx} 
                className="bg-zinc-900 border-l-4 border-acm-lime p-8 shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
              >
                <div className="w-14 h-14 bg-acm-dark rounded flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-acm-lime" />
                </div>
                <h3 className="font-heading text-2xl font-bold uppercase text-white mb-3 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-zinc-400 font-medium text-lg leading-snug">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
