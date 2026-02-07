import Link from 'next/link';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 px-6 border-t border-stone-900/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-3xl font-serif text-gold mb-6 italic">The Glam Space</h3>
          <p className="max-w-md text-stone-500 font-light leading-relaxed mb-8 mx-auto md:mx-0">
            Where artistry meets elegance. We are dedicated to providing the highest quality beauty services and professional education in Karad.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <Link href="#" className="p-2 border border-stone-800 rounded-full hover:border-gold hover:text-gold transition-colors">
                <Instagram size={20} />
            </Link>
            <Link href="#" className="p-2 border border-stone-800 rounded-full hover:border-gold hover:text-gold transition-colors">
                <Facebook size={20} />
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-serif text-white mb-6 tracking-wide">Contact Us</h4>
          <ul className="space-y-4 text-sm font-light">
            <li className="flex items-start justify-center md:justify-start gap-3">
                <MapPin size={18} className="text-gold shrink-0 mt-1" />
                <span>
                    Plot No. 2612, West Wing, Saidapur<br/>
                    Gajanan Housing Society<br/>
                    Karad, Maharashtra 415124
                </span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
                <Mail size={18} className="text-gold shrink-0" />
                <span>hello@theglamspace.com</span>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
            <h4 className="text-lg font-serif text-white mb-6 tracking-wide">Explore</h4>
            <ul className="space-y-3 text-sm font-light">
                <li><Link href="#" className="hover:text-gold transition-colors">Services Menu</Link></li>
                <li><Link href="#" className="hover:text-gold transition-colors">Academy Courses</Link></li>
                <li><Link href="#" className="hover:text-gold transition-colors">Book Appointment</Link></li>
                <li><Link href="#" className="hover:text-gold transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-gold transition-colors">Careers</Link></li>
            </ul>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-stone-900 text-center text-stone-600 text-xs tracking-wider uppercase">
        © {new Date().getFullYear()} The Glam Space Beauty Studio & Academy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
