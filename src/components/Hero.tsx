import { motion } from 'framer-motion';
import { ShoppingBag, MessageCircle, ChevronDown, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Luxury Perfume Display"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/60 to-dark-950/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/70 via-transparent to-dark-950/70" />
      </div>

      {/* Islamic Pattern Overlay */}
      <div className="absolute inset-0 islamic-pattern opacity-30" />

      {/* Smoke/Mist Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="smoke-particle absolute rounded-full bg-gold-400/10 blur-3xl"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              left: `${15 + i * 18}%`,
              bottom: '10%',
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      {/* Decorative Gold Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Bismillah */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold-500/80 font-amiri text-lg md:text-2xl mb-4"
        >
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </motion.p>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold-500" />
          <Sparkles className="text-gold-400 w-4 h-4" />
          <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-2"
        >
          <span className="gold-shimmer">Aalishan</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gold-300/90 mb-2"
        >
          Perfumes
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="font-amiri text-xl sm:text-2xl md:text-3xl text-gold-500/70 mb-6"
        >
          आलिशान परफ्यूम्स
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="font-cormorant text-xl sm:text-2xl md:text-3xl text-dark-200 italic mb-3"
        >
          "Feel the <span className="text-gold-400">Khushboo</span> of Luxury"
        </motion.p>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-10"
        >
          {['Personalized Fragrances', 'Premium Attars', 'Long Lasting'].map((tag, i) => (
            <span key={tag} className="flex items-center gap-2">
              <span className="text-dark-300 font-poppins text-sm md:text-base">{tag}</span>
              {i < 2 && <span className="text-gold-500 hidden sm:inline">✦</span>}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#products"
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-700 text-dark-950 font-semibold text-lg rounded-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gold-500/30 hover:scale-105"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-gold-300 to-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <ShoppingBag size={20} className="relative z-10" />
            <span className="relative z-10 font-poppins">Shop Now</span>
          </a>

          <a
            href="https://wa.me/918446363639?text=Assalamu%20Alaikum!%20I%20want%20to%20order%20from%20Aalishan%20Perfumes.%20Please%20share%20your%20latest%20collection."
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-green-500/50 text-green-400 font-semibold text-lg rounded-full hover:bg-green-500/10 hover:border-green-400 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-green-900/20"
          >
            <MessageCircle size={20} />
            <span className="font-poppins">Order on WhatsApp</span>
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10"
        >
          <div className="flex items-center gap-2">
            <span className="text-gold-400 text-2xl">🕌</span>
            <span className="text-dark-300 text-sm font-poppins">Alcohol-Free</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-400 text-2xl">⭐</span>
            <span className="text-dark-300 text-sm font-poppins">4.3 Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-400 text-2xl">💎</span>
            <span className="text-dark-300 text-sm font-poppins">Premium Quality</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold-400 text-2xl">🏆</span>
            <span className="text-dark-300 text-sm font-poppins">145+ Reviews</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="flex flex-col items-center gap-1 text-gold-500/50 hover:text-gold-400 transition-colors">
          <span className="text-xs font-poppins tracking-widest uppercase">Explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
