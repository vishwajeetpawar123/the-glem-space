import Link from 'next/link';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-stone-950 min-h-screen text-stone-100 selection:bg-gold selection:text-stone-950">
      <Hero />
      
      {/* About Section */}
      <section className="py-24 px-6 md:px-12 bg-stone-900/50 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium mb-4 block">Our Philosophy</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 leading-tight">
                Beauty is an <span className="italic text-gold-light">Experience</span>
            </h2>
            <p className="text-lg md:text-xl text-stone-400 font-light leading-relaxed mb-12 max-w-2xl mx-auto">
                At <span className="text-gold font-serif">The Glam Space</span>, we believe that true elegance lies in the details. 
                Whether you are here for a transformative makeover or to master the art of beauty at our Academy, 
                we ensure perfection in every stroke.
            </p>
            <div className="flex justify-center gap-6">
                <Link href="/about" className="text-stone-300 hover:text-gold uppercase tracking-widest text-sm border-b border-transparent hover:border-gold pb-1 transition-all">
                    Read Our Story
                </Link>
            </div>
        </div>
      </section>

      <Services />

      {/* CTA / Booking Strip */}
      <section className="py-20 bg-gold text-stone-950 text-center px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready for your transformation?</h2>
        <p className="text-stone-900/80 mb-8 max-w-xl mx-auto">Book your appointment today and let our experts take care of you.</p>
        <button className="bg-stone-950 text-gold hover:bg-stone-900 px-10 py-4 font-bold uppercase tracking-wider shadow-2xl transition-transform hover:scale-105">
            Book Appointment
        </button>
      </section>

      <Footer />
    </main>
  );
}
