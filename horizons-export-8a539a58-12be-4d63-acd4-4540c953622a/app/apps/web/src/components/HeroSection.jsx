
import React from 'react';
import { Helmet } from 'react-helmet';

function HeroSection() {
  return (
    <>
      <Helmet>
        <title>Fitness Gym Albania - Modern Gym with Premium Equipment</title>
        <meta name="description" content="Join Fitness Gym Albania - Modern gym with premium equipment and friendly coaches." />
      </Helmet>
      <section id="hero" className="relative w-full h-[320px] md:h-[550px] mt-16 md:mt-20 bg-black overflow-hidden group">
        {/* Video Background - YouTube Iframe */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <iframe
            className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            src="https://www.youtube.com/embed/Sc7LUjbKBHw?autoplay=1&mute=1&loop=1&playlist=Sc7LUjbKBHw&controls=0&showinfo=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&fs=0"
            title="Fitness Gym Albania Background Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ border: 'none' }}
          />
          {/* Minimal overlay */}
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Diagonal Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="url(#gradient)"
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="1440" y2="0">
                <stop offset="0%" stopColor="#DC2626" />
                <stop offset="50%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#DC2626" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>
    </>
  );
}

export default HeroSection;
