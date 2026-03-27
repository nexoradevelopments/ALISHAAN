import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { reviews } from '../data/products';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'text-gold-400 fill-gold-400' : 'text-dark-600'}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const { ref, isInView } = useInView(0.1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoplay]);

  const next = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Overall stats
  const overallRating = 4.3;
  const totalReviews = 145;
  const ratingBreakdown = [
    { stars: 5, percent: 62 },
    { stars: 4, percent: 24 },
    { stars: 3, percent: 9 },
    { stars: 2, percent: 3 },
    { stars: 1, percent: 2 },
  ];

  return (
    <section id="reviews" className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />
      <div className="absolute inset-0 islamic-pattern opacity-15" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-amiri text-gold-500/70 text-lg mb-2">گاہکوں کی رائے</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold gradient-gold mb-4">
            Customer Reviews
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-2 h-2 rounded-full bg-gold-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <p className="text-dark-300 font-poppins max-w-xl mx-auto">
            Don't just take our word for it — hear what our valued customers have to say.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Rating Summary */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="p-8 rounded-2xl bg-gradient-to-br from-dark-800/60 to-dark-900/60 border border-gold-600/15 text-center lg:text-left">
              {/* Big rating */}
              <div className="flex flex-col items-center lg:items-start mb-6">
                <span className="font-playfair text-6xl md:text-7xl font-bold text-gold-400">
                  {overallRating}
                </span>
                <div className="flex items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={
                        i < Math.floor(overallRating)
                          ? 'text-gold-400 fill-gold-400'
                          : i < overallRating
                          ? 'text-gold-400 fill-gold-400/50'
                          : 'text-dark-600'
                      }
                    />
                  ))}
                </div>
                <p className="text-dark-300 font-poppins text-sm mt-2">
                  Based on <span className="text-gold-400 font-semibold">{totalReviews}</span> reviews
                </p>
              </div>

              {/* Rating breakdown */}
              <div className="space-y-3">
                {ratingBreakdown.map((item) => (
                  <div key={item.stars} className="flex items-center gap-3">
                    <span className="text-dark-400 text-sm font-poppins w-3">{item.stars}</span>
                    <Star size={12} className="text-gold-400 fill-gold-400" />
                    <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${item.percent}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-gold-500 to-gold-600 rounded-full"
                      />
                    </div>
                    <span className="text-dark-400 text-xs font-poppins w-8">{item.percent}%</span>
                  </div>
                ))}
              </div>

              {/* Google badge */}
              <div className="mt-6 p-4 bg-dark-800/50 rounded-xl border border-gold-600/10">
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-gold-300 font-poppins text-sm font-semibold">Google Reviews</p>
                    <p className="text-dark-400 text-xs font-poppins">Verified Customer Ratings</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Reviews Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            {/* Featured review */}
            <div className="relative mb-8 p-8 md:p-10 rounded-2xl bg-gradient-to-br from-dark-800/60 to-dark-900/60 border border-gold-600/15 min-h-[220px]">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold-500/15" />

              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <StarRating rating={reviews[currentIndex].rating} />
                <p className="font-cormorant text-xl md:text-2xl text-dark-100 italic mt-4 mb-6 leading-relaxed">
                  "{reviews[currentIndex].text}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center text-dark-950 font-bold font-playfair">
                      {reviews[currentIndex].name[0]}
                    </div>
                    <div>
                      <p className="text-gold-300 font-poppins font-semibold text-sm">
                        {reviews[currentIndex].name}
                      </p>
                      <p className="text-dark-500 text-xs font-poppins">{reviews[currentIndex].date}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Navigation */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-9 h-9 rounded-full bg-dark-700/50 hover:bg-dark-600 text-gold-400 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  className="w-9 h-9 rounded-full bg-dark-700/50 hover:bg-dark-600 text-gold-400 flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Dots */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setAutoplay(false);
                      setCurrentIndex(i);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === currentIndex ? 'bg-gold-400 w-6' : 'bg-dark-600 hover:bg-dark-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Mini review cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {reviews.slice(0, 4).map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className="p-4 rounded-xl bg-dark-800/30 border border-gold-600/10 hover:border-gold-500/20 transition-all"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold-500/60 to-gold-700/60 flex items-center justify-center text-dark-950 font-bold text-xs font-playfair">
                      {review.name[0]}
                    </div>
                    <div>
                      <p className="text-gold-300 font-poppins text-xs font-semibold">{review.name}</p>
                      <StarRating rating={review.rating} />
                    </div>
                  </div>
                  <p className="text-dark-300 text-xs font-poppins line-clamp-2 leading-relaxed">
                    "{review.text}"
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
