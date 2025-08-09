import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Hero images from your public folder
  const heroImages = [
    {
      src: '/hero_video/farid-ershad-fffS2F9_qGw-unsplash.jpg',
      title: 'Discover the Beauty of Afghanistan',
      subtitle: 'Experience the rich cultural heritage, breathtaking landscapes, and warm hospitality of Afghanistan with our expert local guides.',
      cta: 'Explore Destinations',
      ctaLink: '/destinations'
    },
    {
      src: '/hero_video/farid-ershad-yFjNcbriorI-unsplash.jpg',
      title: 'Ancient Cities & Modern Culture',
      subtitle: 'From the historic streets of Kabul to the stunning valleys of Bamyan, discover the perfect blend of tradition and modernity.',
      cta: 'View All Tours',
      ctaLink: '/tours'
    },
    {
      src: '/hero_video/farid-ershad-kHYodJjUgzo-unsplash.jpg',
      title: 'Adventure Awaits in the Mountains',
      subtitle: 'Trek through pristine valleys, explore hidden villages, and experience the untouched beauty of Afghanistan\'s wilderness.',
      cta: 'Start Your Journey',
      ctaLink: '/destinations'
    },
    {
      src: '/hero_video/pexels-sulimansallehi-4117451.jpg',
      title: 'Cultural Heritage & Traditions',
      subtitle: 'Immerse yourself in centuries-old traditions, vibrant markets, and the warm hospitality of Afghan people.',
      cta: 'Learn More',
      ctaLink: '/about'
    },
    {
      src: '/hero_video/pexels-qasimmirzaie-19127799.jpg',
      title: 'Unforgettable Experiences',
      subtitle: 'Create memories that last a lifetime with our carefully curated tours and authentic local experiences.',
      cta: 'Book Now',
      ctaLink: '/tours'
    },
    {
      src: '/hero_video/pexels-qasimmirzaie-20091910.jpg',
      title: 'Explore Hidden Gems',
      subtitle: 'Discover Afghanistan’s best-kept secrets and breathtaking natural wonders.',
      cta: 'See Hidden Gems',
      ctaLink: '/destinations'
    },
    {
      src: '/hero_video/pexels-mansour-ibrahim-218839-6050589.jpg',
      title: 'Nature’s Wonders Await',
      subtitle: 'Marvel at the stunning landscapes and unique wildlife of Afghanistan.',
      cta: 'Marvel at Nature',
      ctaLink: '/destinations'
    },
    {
      src: '/hero_video/pexels-qasimmirzaie-14768022.jpg',
      title: 'Journey Through History',
      subtitle: 'Walk in the footsteps of ancient civilizations and explore historic sites.',
      cta: 'Explore History',
      ctaLink: '/about'
    },
    {
      src: '/hero_video/pexels-sulimansallehi-3883319.jpg',
      title: 'Vibrant Local Life',
      subtitle: 'Experience the colors, sounds, and flavors of Afghan daily life.',
      cta: 'Experience Culture',
      ctaLink: '/about'
    },
    {
      src: '/hero_video/pexels-sulimansallehi-1484776.jpg',
      title: 'A Photographer’s Paradise',
      subtitle: 'Capture the beauty of Afghanistan’s landscapes and people.',
      cta: 'See Photo Spots',
      ctaLink: '/destinations'
    },
    {
      src: '/hero_video/pexels-mahdi-ansel-54157781-31736016.jpg',
      title: 'Peaceful Retreats',
      subtitle: 'Find tranquility in Afghanistan’s serene and untouched locations.',
      cta: 'Find Retreats',
      ctaLink: '/destinations'
    },
    {
      src: '/hero_video/qasim-mirzaie-izrU4buCzO4-unsplash.jpg',
      title: 'Meet the Locals',
      subtitle: 'Connect with the friendly and welcoming people of Afghanistan.',
      cta: 'Meet Locals',
      ctaLink: '/about'
    },
    {
      src: '/hero_video/patrick-hendry--HUe_KFNzqs-unsplash.jpg',
      title: 'Epic Landscapes',
      subtitle: 'Stand in awe of Afghanistan’s dramatic mountains and valleys.',
      cta: 'See Landscapes',
      ctaLink: '/destinations'
    },
    {
      src: '/hero_video/nasim-dadfar-P28_NVphFFU-unsplash.jpg',
      title: 'Timeless Beauty',
      subtitle: 'Discover the timeless beauty and enduring spirit of Afghanistan.',
      cta: 'Discover More',
      ctaLink: '/about'
    }
  ];

  // Auto-advance slider
  useEffect(() => {
    if (!isHovered) {
      const timer = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);

      return () => clearInterval(timer);
    }
  }, [isHovered, heroImages.length]);

  // Manual navigation
  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
    );
  }, [heroImages.length]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? heroImages.length - 1 : prevIndex - 1
    );
  }, [heroImages.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  return (
    <section 
      className="relative h-screen overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${heroImages[currentIndex].src})`
            }}
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 container-max section-padding h-full flex flex-col justify-center">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                {heroImages[currentIndex].title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
                {heroImages[currentIndex].subtitle}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="btn-primary text-lg px-8 py-3" 
                  onClick={() => navigate(heroImages[currentIndex].ctaLink)}
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  {heroImages[currentIndex].cta}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="btn-secondary text-lg px-8 py-3 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-gray-900" 
                  onClick={() => navigate('/tours')}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  View All Tours
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
        onClick={goToPrevious}
      >
        <ChevronLeft className="w-6 h-6" />
      </motion.button>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
        onClick={goToNext}
      >
        <ChevronRight className="w-6 h-6" />
      </motion.button>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {heroImages.map((_, index) => (
          <motion.button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-white scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            onClick={() => goToSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
