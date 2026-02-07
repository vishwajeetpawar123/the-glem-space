import Image from 'next/image';

const services = [
  {
    title: "Hair Mastery",
    desc: "Cuts, Color, Keratin, and bespoke styling designed to enhance your natural beauty.",
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop",
  },
  {
    title: "Skin & Aesthetics",
    desc: "Advanced hydra-facials, peels, and glow treatments for radiant, healthy skin.",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Bridal Studio",
    desc: "Exquisite bridal makeup and styling to make your special day unforgettable.",
    img: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "The Academy",
    desc: "Start your career. Professional courses in hair, makeup, and salon management.",
    img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop",
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-stone-900 px-6 border-b border-stone-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-widest text-xs font-semibold">Transform Yourself</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">
            Our Signature Services
            </h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group relative bg-stone-950 overflow-hidden shadow-xl hover:shadow-gold/10 transition-all duration-500 border border-stone-800 hover:border-gold/50">
                <div className="h-80 relative overflow-hidden">
                    <Image
                        src={s.img}
                        alt={s.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[40%] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-90" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-serif text-white mb-2 group-hover:text-gold transition-colors">{s.title}</h3>
                    <p className="text-stone-400 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
                        {s.desc}
                    </p>
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <span className="text-gold text-xs uppercase tracking-widest border-b border-gold pb-1">Learn More</span>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
