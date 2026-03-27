import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Droplets, Award, Heart, Sparkles, Star, Shield } from 'lucide-react';

const features = [
  {
    icon: <Droplets className="w-6 h-6" />,
    title: 'Pure Attars',
    desc: 'Authentic alcohol-free attars crafted from natural ingredients, perfect for daily use and prayers.',
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Premium Quality',
    desc: 'Every fragrance is carefully selected and tested for longevity, projection, and authenticity.',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Personalized Service',
    desc: 'Our experts help you discover your perfect scent based on your personality and preferences.',
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Custom Blends',
    desc: 'Get designer dupes and custom-made fragrances crafted exclusively for you.',
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: 'Imported Collection',
    desc: 'Wide range of international brands imported directly from UAE, Saudi Arabia & beyond.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Trusted Since Years',
    desc: 'One of the most trusted perfume shops in Aurangabad with 145+ satisfied customers.',
  },
];

export default function About() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />
      <div className="absolute inset-0 islamic-pattern opacity-20" />

      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-gold-600/20 rounded-tl-3xl" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-gold-600/20 rounded-br-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-amiri text-gold-500/70 text-lg mb-2">ہماری کہانی</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold gradient-gold mb-4">
            Our Story
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-2 h-2 rounded-full bg-gold-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500 to-gold-700 rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-sm" />
            <div className="relative rounded-2xl overflow-hidden border border-gold-600/20">
              <img
                src="/images/about-bg.jpg"
                alt="Aalishan Perfumes Collection"
                className="w-full h-80 md:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-amiri text-gold-300 text-xl md:text-2xl">
                  "خوشبو ہی ایمان کی پہچان ہے"
                </p>
                <p className="text-dark-300 text-sm mt-1 font-poppins italic">
                  "Fragrance is the identity of faith"
                </p>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-gold-500 to-gold-700 text-dark-950 px-4 py-2 rounded-full font-poppins font-bold text-sm shadow-lg shadow-gold-500/30">
              Est. Aurangabad
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="font-playfair text-2xl md:text-3xl text-gold-300 font-bold mb-6">
              The Finest Fragrances in Aurangabad
            </h3>
            <div className="space-y-4 text-dark-200 font-poppins leading-relaxed">
              <p>
                <span className="text-gold-400 font-semibold">Aalishan Perfumes</span> is one of the most
                trusted and beloved perfume shops in Aurangabad, nestled in the historic{' '}
                <span className="text-gold-400">Champa Masjid Chowk, Mondha</span>. For years, we have been
                serving the people of Aurangabad with the finest fragrances from around the world.
              </p>
              <p>
                We take immense pride in our curated collection of <span className="text-gold-400">pure alcohol-free attars</span>,
                premium perfumes, and imported international brands. Our specialty lies in{' '}
                <span className="text-gold-400">custom-made fragrances</span> — whether you desire a dupe of your
                favourite designer scent or a completely unique blend, our master perfumer crafts it with love and expertise.
              </p>
              <p>
                At Aalishan, every customer is treated like family. We believe in{' '}
                <span className="text-gold-400">personalized fragrance consultation</span>, helping you discover the
                scent that truly reflects your personality. With over{' '}
                <span className="text-gold-400">145+ positive reviews</span> and a{' '}
                <span className="text-gold-400">4.3-star rating</span>, our customers' trust speaks for itself.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { num: '145+', label: 'Reviews' },
                { num: '4.3⭐', label: 'Rating' },
                { num: '500+', label: 'Fragrances' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-3 rounded-xl bg-dark-800/50 border border-gold-600/10">
                  <p className="font-playfair text-2xl md:text-3xl text-gold-400 font-bold">{stat.num}</p>
                  <p className="text-dark-400 text-xs font-poppins mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
              className="group p-6 rounded-2xl bg-dark-800/30 border border-gold-600/10 hover:border-gold-500/30 hover:bg-dark-800/50 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 flex items-center justify-center text-gold-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="font-playfair text-lg text-gold-300 font-semibold mb-2">{feature.title}</h4>
              <p className="text-dark-300 text-sm font-poppins leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
