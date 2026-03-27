import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ShoppingBag, Star, MessageCircle, Plus, Minus, Leaf } from 'lucide-react';
import { products, categories, type Product } from '../data/products';

function generateWhatsAppLink(product: Product, qty: number) {
  const message = `Assalamu Alaikum! I want to order from *Aalishan Perfumes*:%0A%0A🛍️ *Product:* ${product.name}%0A💰 *Price:* ₹${product.price}%0A📦 *Quantity:* ${qty}%0A💵 *Total:* ₹${product.price * qty}%0A%0APlease confirm availability. JazakAllah Khair!`;
  return `https://wa.me/918446363639?text=${message}`;
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [qty, setQty] = useState(1);
  const [showQty, setShowQty] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      layout
      className="product-card group relative rounded-2xl overflow-hidden bg-gradient-to-b from-dark-800/80 to-dark-900/80 border border-gold-600/10 hover:border-gold-500/30"
    >
      {/* Image */}
      <div className="relative h-52 md:h-60 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-gold-500 to-gold-600 text-dark-950 text-xs font-bold font-poppins rounded-full shadow-lg">
            {product.badge}
          </span>
        )}

        {/* Alcohol-free badge */}
        {product.isAlcoholFree && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-green-600/90 text-white text-xs font-poppins rounded-full">
            <Leaf size={10} />
            Alcohol-Free
          </span>
        )}

        {/* Rating */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 bg-dark-950/70 backdrop-blur-sm rounded-full">
          <Star size={12} className="text-gold-400 fill-gold-400" />
          <span className="text-gold-300 text-xs font-poppins">{product.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Urdu name */}
        {product.nameUrdu && (
          <p className="text-gold-500/50 font-amiri text-sm text-right mb-1">{product.nameUrdu}</p>
        )}

        <h3 className="font-playfair text-lg md:text-xl text-gold-200 font-bold mb-1 group-hover:text-gold-300 transition-colors">
          {product.name}
        </h3>

        <p className="text-dark-400 text-xs font-poppins mb-3 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-playfair text-2xl text-gold-400 font-bold">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-dark-500 line-through text-sm font-poppins">₹{product.originalPrice}</span>
          )}
          {product.originalPrice && (
            <span className="text-green-400 text-xs font-poppins font-semibold">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>

        {/* Quantity & Order */}
        <div className="space-y-3">
          {showQty && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center justify-between bg-dark-800 rounded-xl p-2"
            >
              <span className="text-dark-300 text-xs font-poppins pl-2">Quantity:</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg bg-dark-700 hover:bg-dark-600 text-gold-400 flex items-center justify-center transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="text-gold-300 font-bold font-poppins w-6 text-center">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-8 h-8 rounded-lg bg-dark-700 hover:bg-dark-600 text-gold-400 flex items-center justify-center transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </motion.div>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => setShowQty(!showQty)}
              className="flex-shrink-0 w-10 h-10 rounded-xl border border-gold-600/20 hover:border-gold-500/50 text-gold-400 flex items-center justify-center transition-all hover:bg-gold-500/10"
            >
              <ShoppingBag size={16} />
            </button>
            <a
              href={generateWhatsAppLink(product, qty)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white py-2.5 rounded-xl text-sm font-medium font-poppins transition-all duration-300 hover:shadow-lg hover:shadow-green-900/30"
            >
              <MessageCircle size={16} />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { ref, isInView } = useInView(0.05);

  const filtered = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute inset-0 islamic-pattern opacity-15" />

      {/* Decorative glow */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-amiri text-gold-500/70 text-lg mb-2">ہماری خوشبو</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold gradient-gold mb-4">
            Our Collection
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-2 h-2 rounded-full bg-gold-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <p className="text-dark-300 font-poppins max-w-xl mx-auto">
            Discover our exquisite range of attars, perfumes, and imported fragrances.
            Each scent is handpicked with love and care.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 md:px-6 py-2.5 rounded-full text-sm font-poppins font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-500 to-gold-700 text-dark-950 shadow-lg shadow-gold-500/20'
                  : 'bg-dark-800/50 text-dark-300 border border-gold-600/10 hover:border-gold-500/30 hover:text-gold-300'
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-14"
        >
          <p className="text-dark-400 font-poppins mb-4">
            Can't find what you're looking for? Let us know!
          </p>
          <a
            href="https://wa.me/918446363639?text=Assalamu%20Alaikum!%20I'm%20looking%20for%20a%20specific%20fragrance.%20Can%20you%20help?"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-700 text-dark-950 font-semibold rounded-full hover:shadow-2xl hover:shadow-gold-500/20 transition-all duration-500 hover:scale-105 font-poppins"
          >
            <MessageCircle size={18} />
            Request Custom Fragrance
          </a>
        </motion.div>
      </div>
    </section>
  );
}
