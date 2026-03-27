import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    src: '/images/hero-bg.jpg',
    alt: 'Premium Perfume Collection Display',
    caption: 'Our Premium Collection',
  },
  {
    src: '/images/attar-collection.jpg',
    alt: 'Traditional Attar Bottles',
    caption: 'Pure Attar Selection',
  },
  {
    src: '/images/premium-perfume.jpg',
    alt: 'Luxury Perfume Bottle',
    caption: 'Luxury Fragrances',
  },
  {
    src: '/images/imported-brands.jpg',
    alt: 'Imported International Brands',
    caption: 'Imported Brands',
  },
  {
    src: '/images/custom-fragrance.jpg',
    alt: 'Custom Fragrance Making',
    caption: 'Custom Blending',
  },
  {
    src: '/images/shop-interior.jpg',
    alt: 'Aalishan Perfumes Shop Interior',
    caption: 'Our Store',
  },
  {
    src: '/images/gallery-1.jpg',
    alt: 'Ornate Attar Bottle Close-up',
    caption: 'Exquisite Attars',
  },
  {
    src: '/images/gallery-2.jpg',
    alt: 'Perfume Bottles Display',
    caption: 'Premium Display',
  },
  {
    src: '/images/about-bg.jpg',
    alt: 'Arabian Fragrances & Ingredients',
    caption: 'Arabian Heritage',
  },
];

export default function Gallery() {
  const { ref, isInView } = useInView(0.1);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute inset-0 islamic-pattern opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="font-amiri text-gold-500/70 text-lg mb-2">ہماری گیلری</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold gradient-gold mb-4">
            Gallery
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-2 h-2 rounded-full bg-gold-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <p className="text-dark-300 font-poppins max-w-xl mx-auto">
            A glimpse into the world of Aalishan Perfumes — where luxury meets tradition.
          </p>
        </motion.div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
              className={`group relative rounded-xl overflow-hidden cursor-pointer ${
                i === 0 || i === 5 ? 'md:row-span-2' : ''
              } ${i === 0 || i === 5 ? 'h-64 md:h-full' : 'h-48 md:h-56'}`}
              onClick={() => setSelectedImage(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 backdrop-blur-sm flex items-center justify-center mb-3 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="text-gold-300 w-5 h-5" />
                </div>
                <p className="text-gold-300 font-playfair text-sm md:text-base font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.caption}
                </p>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-xl border-2 border-gold-500/0 group-hover:border-gold-500/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="w-full h-full object-contain rounded-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-dark-950/90 to-transparent rounded-b-2xl">
                <p className="font-playfair text-xl text-gold-300 font-semibold">
                  {galleryImages[selectedImage].caption}
                </p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-dark-800/80 hover:bg-dark-700 text-gold-400 flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
