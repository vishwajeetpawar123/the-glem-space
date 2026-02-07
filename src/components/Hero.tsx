import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-stone-950">
      {/* Background Image - Using a placeholder for now, replace with actual salon photo later */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2070&auto=format&fit=crop" // High-end salon vibe
          alt="Luxury Salon Interior"
          fill
          className="object-cover opacity-40 grayscale-[20%]"
          priority
        />
        {/* Gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-transparent to-stone-950" />
        <div className="absolute inset-0 bg-stone-950/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6 animate-fade-in-up">
        <div className="mb-6 px-4 py-1 border border-gold/30 rounded-full bg-stone-950/40 backdrop-blur-sm">
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-gold-light font-medium">Karad's Finest</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 drop-shadow-2xl tracking-tight leading-tight">
          The Glam <span className="text-gold italic">Space</span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-stone-300 mb-10 font-light tracking-wide leading-relaxed">
          Experience artistry that transforms. From bespoke hair styling to advanced skin treatments and professional academy training.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <button className="px-8 py-4 bg-gold hover:bg-gold-light text-stone-950 font-bold tracking-wide text-sm uppercase rounded-none transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            Book Now
          </button>
          <button className="px-8 py-4 border border-stone-500 hover:border-gold hover:text-gold text-stone-300 font-medium tracking-wide text-sm uppercase rounded-none backdrop-blur-sm transition-all">
            Explore Academy
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white">
            <path d="M7 13L12 18L17 13M12 6L12 17" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
