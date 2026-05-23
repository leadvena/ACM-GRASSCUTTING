export function Gallery() {
  const cases = [
    {
      id: 1,
      before: 'https://images.unsplash.com/photo-1585320806297-9794b3e4ce88?auto=format&fit=crop&q=80&w=800&h=600',
      after: 'https://images.unsplash.com/photo-1592424001806-b8b45610ec1f?auto=format&fit=crop&q=80&w=800&h=600',
      alt: 'Lawn cutting transformation'
    },
    {
      id: 2,
      before: 'https://images.unsplash.com/photo-1605600659873-d808a1d85f7a?auto=format&fit=crop&q=80&w=800&h=600',
      after: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800&h=600',
      alt: 'Rubbish removal'
    },
    {
      id: 3,
      before: 'https://images.unsplash.com/photo-1510255959958-36f4d546059d?auto=format&fit=crop&q=80&w=800&h=600',
      after: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800&h=600',
      alt: 'Power washing transformation'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white" id="gallery">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase tracking-tight text-zinc-900">
            See the Results
          </h2>
          <div className="w-24 h-2 bg-acm-lime mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="space-y-12">
          {cases.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row gap-4 bg-zinc-100 p-4 rounded shadow-sm border-2 border-zinc-200">
              <div className="relative flex-1 group overflow-hidden bg-black">
                <img 
                  src={item.before} 
                  alt={`Before: ${item.alt}`} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute top-4 left-4 bg-black text-white font-black uppercase tracking-widest px-4 py-2 text-sm border-2 border-white">
                  Before
                </div>
              </div>
              <div className="relative flex-1 group overflow-hidden bg-black">
                <img 
                  src={item.after} 
                  alt={`After: ${item.alt}`} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-acm-lime text-black font-black uppercase tracking-widest px-4 py-2 text-sm border-2 border-black">
                  After
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
