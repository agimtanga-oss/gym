
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

function PhotoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const photos = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1647645426550-c36f3727ec71?w=1200&h=800&fit=crop&q=80',
      alt: 'Modern gym interior with premium equipment'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1660921033451-ff4c849bfc99?w=1200&h=800&fit=crop&q=80',
      alt: 'Cardio training area with treadmills'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1595235384607-1b28167f8d2f?w=1200&h=800&fit=crop&q=80',
      alt: 'Strength training zone with weights'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1637666133087-23b7138ea721?w=1200&h=800&fit=crop&q=80',
      alt: 'Group fitness class in action'
    }
  ];

  const handleNext = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isAnimating) return;

    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
    // Debounce to prevent rapid clicking issues
    setTimeout(() => setIsAnimating(false), 400);
  }, [isAnimating, photos.length]);

  const handlePrev = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isAnimating) return;

    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setTimeout(() => setIsAnimating(false), 400);
  }, [isAnimating, photos.length]);

  return (
    <section id="photos" className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-12"
        >
          <span className="text-red-600">←</span> Photos <span className="text-red-600">→</span>
        </motion.h2>

        <div className="relative max-w-5xl mx-auto group">
          {/* Carousel */}
          <div className="relative overflow-hidden rounded-2xl">
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {photos.map((photo) => (
                <div key={photo.id} className="min-w-full px-2">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative aspect-[4/3] bg-gray-900 rounded-xl overflow-hidden shadow-2xl cursor-pointer"
                    onClick={() => setSelectedPhoto(photo)}
                  >
                    <img
                      src={photo.url}
                      alt={photo.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows - Positioned safely inside/overlaying for mobile reliability */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={isAnimating}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-red-600/90 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-all z-20 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={isAnimating}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-red-600/90 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-all z-20 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {photos.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  if (!isAnimating) setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-red-600 w-8' : 'bg-gray-600'
                }`}
                aria-label={`Go to photo ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors z-50"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>
              <motion.img
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                src={selectedPhoto.url}
                alt={selectedPhoto.alt}
                className="max-w-full max-h-full object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default PhotoGallery;
