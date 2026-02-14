
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import Header from '@/components/Header.jsx';
import HeroSection from '@/components/HeroSection.jsx';
import VideoGallery from '@/components/VideoGallery.jsx';
import PhotoGallery from '@/components/PhotoGallery.jsx';
import GymClasses from '@/components/GymClasses.jsx';
import AboutUs from '@/components/AboutUs.jsx';
import Pricing from '@/components/Pricing.jsx';
import Footer from '@/components/Footer.jsx';

function App() {
  return (
    <BrowserRouter>
      <Helmet>
        <title>Fitness Gym Albania - Modern Gym with Premium Equipment & Expert Coaches</title>
        <meta name="description" content="Join Fitness Gym Albania - the premier fitness destination with modern equipment, expert coaches, and a friendly community. Book your session on WhatsApp today!" />
        <meta name="keywords" content="fitness gym albania, gym tirana, fitness center, personal training, group classes, strength training, cardio" />
        <meta property="og:title" content="Fitness Gym Albania - Transform Your Body" />
        <meta property="og:description" content="Modern gym with premium equipment and friendly coaches in Albania" />
        <meta property="og:type" content="website" />
      </Helmet>
      <ScrollToTop />
      <div className="min-h-screen bg-black text-white">
        <Header />
        <main>
          <HeroSection />
          <VideoGallery />
          <PhotoGallery />
          <GymClasses />
          <AboutUs />
          <Pricing />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
