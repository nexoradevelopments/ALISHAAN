import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import {
  Layers,
  Palette,
  Clock,
  Leaf,
  UserCheck,
  ShieldCheck,
  Truck,
  HeartHandshake,
} from 'lucide-react';

const reasons = [
  {
    icon: <Layers className="w-7 h-7" />,
    title: 'Huge Variety',
    description: 'Over 500+ fragrances including attars, perfumes, and imported brands under one roof.',
    quote: '"Huge variety of perfumes & attars"',
  },
  {
    icon: <Palette className="w-7 h-7" />,
    title: 'Custom-Made Fragrances',
    description: 'Get designer dupes or your own unique blend crafted by our master perfumer.',
    quote: '"Custom-made fragrances available"',
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: 'Long Lasting Quality',
    description: 'Our fragrances are known for their incredible longevity and sillage.',
    quote: '"Long lasting premium quality"',
  },
  {
    icon: <Leaf className="w-7 h-7" />,
    title: 'Alcohol-Free Options',
    description: 'Wide range of pure, alcohol-free attars perfect for daily use and namaz.',
    quote: '"Alcohol-free options"',
  },
  {
    icon: <UserCheck className="w-7 h-7" />,
    title: 'Personalized Selection',
    description: 'Our experts help you find the perfect fragrance matching your personality.',
    quote: '"Personalized perfume selection"',
  },
  {
    icon: <HeartHandshake className="w-7 h-7" />,
    title: 'Family-Like Service',
    description: 'Every customer is treated with respect and care, like family. We value your trust.',
    quote: '"Best service in Aurangabad"',
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: '100% Authentic',
    description: 'All imported brands are genuine and verified. No copies, no compromise.',
    quote: '"Guaranteed authentic products"',
  },
  {
    icon: <Truck className="w-7 h-7" />,
    title: 'WhatsApp Ordering',
    description: 'Order easily via WhatsApp. Quick response and hassle-free experience.',
    quote: '"Easy ordering process"',
  },
];

export default function WhyChooseUs() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="why-us" className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/80 to-dark-950" />
      <div className="absolute inset-0 islamic-pattern opacity-15" />

      {/* Decorative glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-amiri text-gold-500/70 text-lg mb-2">ہمیں کیوں چنیں</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold gradient-gold mb-4">
            Why Choose Us
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-2 h-2 rounded-full bg-gold-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <p className="text-dark-300 font-poppins max-w-2xl mx-auto">
            From premium quality to personalized service, here's why Aurangabad trusts Aalishan Perfumes for their fragrance needs.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="group relative p-6 rounded-2xl bg-gradient-to-b from-dark-800/40 to-dark-900/40 border border-gold-600/10 hover:border-gold-500/30 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-gold-500/5"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500/15 to-gold-700/10 flex items-center justify-center text-gold-400 mb-5 group-hover:from-gold-500/25 group-hover:to-gold-700/20 transition-all duration-500 group-hover:scale-110">
                {reason.icon}
              </div>

              <h3 className="font-playfair text-lg text-gold-200 font-bold mb-2 group-hover:text-gold-300 transition-colors">
                {reason.title}
              </h3>
              <p className="text-dark-400 text-sm font-poppins leading-relaxed mb-4">
                {reason.description}
              </p>

              {/* Quote from reviews */}
              <p className="text-gold-500/50 text-xs font-cormorant italic border-t border-gold-600/10 pt-3">
                {reason.quote}
              </p>

              {/* Hover gradient line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-500 to-gold-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
