
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Play } from 'lucide-react';

function VideoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const videos = [
    {
      id: 1,
      label: 'Training Area',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      poster: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80'
    },
    {
      id: 2,
      label: 'Cardio Zone',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      poster: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop&q=80'
    },
    {
      id: 3,
      label: 'Strength Zone',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      poster: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop&q=80'
    }
  ];

  const handleNext = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isAnimating) return;

    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % videos.length);
    setTimeout(() => setIsAnimating(false), 400);
  }, [isAnimating, videos.length]);

  const handlePrev = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isAnimating) return;

    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
    setTimeout(() => setIsAnimating(false), 400);
  }, [isAnimating, videos.length]);

  return (
    <section id="videos" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-12"
        >
          <span className="text-red-600">←</span> Videos <span className="text-red-600">→</span>
        </motion.h2>

        <div className="relative max-w-4xl mx-auto group">
          {/* Carousel */}
          <div className="relative overflow-hidden rounded-2xl">
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {videos.map((video) => (
                <div key={video.id} className="min-w-full px-2">
                  <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl group">
                    <video
                      poster={video.poster}
                      muted
                      className="w-full h-full object-cover"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedVideo(video);
                      }}
                    >
                      <source src={video.url} type="video/mp4" />
                    </video>
                    <div 
                      className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all cursor-pointer flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedVideo(video);
                      }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="bg-red-600 rounded-full p-4"
                      >
                        <Play size={32} className="text-white" />
                      </motion.div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pointer-events-none">
                      <h3 className="text-white text-xl font-semibold">{video.label}</h3>
                    </div>
                  </div>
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
            aria-label="Previous video"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={isAnimating}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-red-600/90 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-all z-20 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next video"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {videos.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  if (!isAnimating) setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-red-600 w-8' : 'bg-gray-600'
                }`}
                aria-label={`Go to video ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Full-Screen Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedVideo(null)}
            >
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors z-50"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
              <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
                <video
                  controls
                  autoPlay
                  className="w-full rounded-lg"
                  poster={selectedVideo.poster}
                >
                  <source src={selectedVideo.url} type="video/mp4" />
                </video>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default VideoGallery;
