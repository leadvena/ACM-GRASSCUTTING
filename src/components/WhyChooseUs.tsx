import { Users, CalendarCheck, MapPin } from 'lucide-react';

export function WhyChooseUs() {
  const points = [
    {
      icon: Users,
      title: '2-Man Professional Team',
      desc: 'Twice as fast, heavy lifting handled.'
    },
    {
      icon: CalendarCheck,
      title: 'Available 7 Days',
      desc: 'We work when you need us, including weekends.'
    },
    {
      icon: MapPin,
      title: 'Covering All of Belfast',
      desc: 'North, South, East, West - we have you covered.'
    }
  ];

  return (
    <section className="bg-acm-dark py-16 px-4 sm:px-6 lg:px-8 border-y-8 border-acm-lime">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((pt, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 text-white">
              <div className="bg-zinc-800 border-2 border-acm-lime p-5 rounded-full mb-6">
                <pt.icon className="w-12 h-12 text-acm-lime" />
              </div>
              <h3 className="font-heading text-2xl font-bold uppercase mb-2 tracking-tight">
                {pt.title}
              </h3>
              <p className="text-zinc-300 text-lg font-medium">
                {pt.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
