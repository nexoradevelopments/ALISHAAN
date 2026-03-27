import { Heart, MessageCircle, Phone, MapPin, ChevronUp } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

const categories = [
  { name: 'Pure Attars', href: '#products' },
  { name: 'Premium Perfumes', href: '#products' },
  { name: 'Imported Brands', href: '#products' },
  { name: 'Custom Fragrances', href: '#products' },
  { name: 'Alcohol-Free', href: '#products' },
  { name: 'Gift Sets', href: '#products' },
];

export default function Footer() {
  return (
    <footer className="relative bg-dark-950 border-t border-gold-600/15 overflow-hidden">
      {/* Gold line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      {/* Islamic pattern */}
      <div className="absolute inset-0 islamic-pattern opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 py-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center shadow-lg shadow-gold-500/20">
                <span className="text-dark-950 font-bold text-xl font-playfair">A</span>
              </div>
              <div>
                <h3 className="text-gold-300 font-playfair font-bold text-xl">Aalishan</h3>
                <p className="text-gold-500/50 text-xs font-amiri">आलिशान परफ्यूम्स</p>
              </div>
            </div>
            <p className="text-dark-400 font-poppins text-sm leading-relaxed mb-5">
              Premium perfumes, pure attars, and imported fragrances.
              Your trusted fragrance destination in Aurangabad since years.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/918446363639"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-green-600/10 border border-green-500/20 text-green-400 flex items-center justify-center hover:bg-green-600/20 transition-all"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pink-600/10 border border-pink-500/20 text-pink-400 flex items-center justify-center hover:bg-pink-600/20 transition-all"
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href="tel:+918446363639"
                className="w-10 h-10 rounded-full bg-gold-600/10 border border-gold-500/20 text-gold-400 flex items-center justify-center hover:bg-gold-600/20 transition-all"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-gold-300 font-semibold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-dark-400 hover:text-gold-400 font-poppins text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-600/30 group-hover:bg-gold-400 transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-playfair text-gold-300 font-semibold text-lg mb-5">Categories</h4>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <a
                    href={cat.href}
                    className="text-dark-400 hover:text-gold-400 font-poppins text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-600/30 group-hover:bg-gold-400 transition-colors" />
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-playfair text-gold-300 font-semibold text-lg mb-5">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                <p className="text-dark-400 font-poppins text-sm leading-relaxed">
                  Champa Masjid Chowk, Kaiser Colony, Mondha, Aurangabad, Maharashtra 431001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold-500 flex-shrink-0" />
                <a href="tel:+918446363639" className="text-dark-400 hover:text-gold-400 font-poppins text-sm transition-colors">
                  +91 84463 63639
                </a>
              </div>
              <a
                href="https://wa.me/918446363639?text=Assalamu%20Alaikum!%20I%20want%20to%20order%20from%20Aalishan%20Perfumes."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full text-sm font-medium font-poppins hover:shadow-lg hover:shadow-green-900/30 transition-all duration-300"
              >
                <MessageCircle size={16} />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gold-600/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-xs font-poppins text-center md:text-left">
            © {new Date().getFullYear()} Aalishan Perfumes (आलिशान परफ्यूम्स). All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-dark-500 text-xs font-poppins">
            Made with <Heart size={12} className="text-red-500 fill-red-500 mx-1" /> in Aurangabad
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full bg-gold-600/10 border border-gold-500/20 text-gold-400 flex items-center justify-center hover:bg-gold-600/20 transition-all"
          >
            <ChevronUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
