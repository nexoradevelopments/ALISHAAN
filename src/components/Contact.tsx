import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  Mail,
} from 'lucide-react';

export default function Contact() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="contact" className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/80 to-dark-950" />
      <div className="absolute inset-0 islamic-pattern opacity-15" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-amiri text-gold-500/70 text-lg mb-2">رابطہ کریں</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold gradient-gold mb-4">
            Visit Our Store
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-2 h-2 rounded-full bg-gold-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <p className="text-dark-300 font-poppins max-w-xl mx-auto">
            Come experience our fragrances in person. We'd love to help you find your perfect scent.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Address Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-dark-800/60 to-dark-900/60 border border-gold-600/15 hover:border-gold-500/30 transition-all duration-500 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 flex items-center justify-center text-gold-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg text-gold-300 font-semibold mb-2">Store Address</h3>
                  <p className="text-dark-300 font-poppins text-sm leading-relaxed">
                    Champa Masjid Chowk, Kaiser Colony,<br />
                    Mondha, Aurangabad,<br />
                    Maharashtra 431001
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Aalishan+Perfumes+Mondha+Aurangabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 text-gold-400 hover:text-gold-300 text-sm font-poppins font-medium transition-colors"
                  >
                    <Navigation size={14} />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-dark-800/60 to-dark-900/60 border border-gold-600/15 hover:border-gold-500/30 transition-all duration-500 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 flex items-center justify-center text-gold-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg text-gold-300 font-semibold mb-2">Phone / WhatsApp</h3>
                  <a
                    href="tel:+918446363639"
                    className="text-dark-300 hover:text-gold-400 font-poppins text-sm transition-colors block"
                  >
                    +91 84463 63639
                  </a>
                  <a
                    href="https://wa.me/918446363639?text=Assalamu%20Alaikum!%20I%20want%20to%20know%20about%20your%20perfumes."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 text-green-400 hover:text-green-300 text-sm font-poppins font-medium transition-colors"
                  >
                    <MessageCircle size={14} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-dark-800/60 to-dark-900/60 border border-gold-600/15 hover:border-gold-500/30 transition-all duration-500 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 flex items-center justify-center text-gold-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg text-gold-300 font-semibold mb-2">Store Hours</h3>
                  <div className="space-y-1 text-dark-300 font-poppins text-sm">
                    <p>Monday – Saturday: <span className="text-gold-400">10:00 AM – 10:00 PM</span></p>
                    <p>Sunday: <span className="text-gold-400">11:00 AM – 9:00 PM</span></p>
                    <p className="text-dark-500 text-xs mt-2 italic">
                      * Jummah break: 12:30 PM – 2:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <a
                href="https://wa.me/918446363639"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-green-600/10 border border-green-500/20 text-green-400 hover:bg-green-600/20 hover:border-green-500/40 transition-all font-poppins font-medium text-sm"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="#"
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-pink-600/10 border border-pink-500/20 text-pink-400 hover:bg-pink-600/20 hover:border-pink-500/40 transition-all font-poppins font-medium text-sm"
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                Instagram
              </a>
              <a
                href="mailto:aalishanperfumes@gmail.com"
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 hover:bg-blue-600/20 hover:border-blue-500/40 transition-all font-poppins font-medium text-sm"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            <div className="relative rounded-2xl overflow-hidden border border-gold-600/15 h-[400px] md:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.2!2d75.33!3d19.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMondha%2C+Aurangabad!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aalishan Perfumes Location"
              />
              {/* Map overlay card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-dark-950/90 backdrop-blur-xl rounded-xl border border-gold-600/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center text-dark-950 font-bold font-playfair flex-shrink-0">
                    A
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-playfair text-gold-300 font-semibold text-sm">Aalishan Perfumes</p>
                    <p className="text-dark-400 text-xs font-poppins truncate">Champa Masjid Chowk, Mondha, Aurangabad</p>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Aalishan+Perfumes+Champa+Masjid+Chowk+Mondha+Aurangabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-dark-950 text-xs font-bold font-poppins rounded-lg hover:shadow-lg hover:shadow-gold-500/20 transition-all flex-shrink-0"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Near landmarks */}
            <div className="p-4 rounded-xl bg-dark-800/30 border border-gold-600/10">
              <p className="text-dark-400 text-xs font-poppins mb-2 uppercase tracking-wider">Nearby Landmarks</p>
              <div className="flex flex-wrap gap-2">
                {['Champa Masjid', 'Mondha Naka', 'Kaiser Colony', 'City Chowk'].map((place) => (
                  <span
                    key={place}
                    className="px-3 py-1.5 bg-dark-700/50 text-dark-300 text-xs font-poppins rounded-full border border-gold-600/10"
                  >
                    📍 {place}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
