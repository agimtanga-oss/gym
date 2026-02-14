
import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Users, Award, MessageCircle } from 'lucide-react';
import { Helmet } from 'react-helmet';

function AboutUs() {
  const highlights = [
    {
      icon: <Dumbbell size={40} />,
      title: 'Modern Equipment',
      description: 'State-of-the-art machines and free weights for all fitness levels'
    },
    {
      icon: <Users size={40} />,
      title: 'Expert Coaches',
      description: 'Certified trainers dedicated to helping you achieve your goals'
    },
    {
      icon: <Award size={40} />,
      title: 'Friendly Community',
      description: 'Join a supportive environment where everyone motivates each other'
    }
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/355XXXXXXXXX?text=I want to learn more about Fitness Gym Albania', '_blank');
  };

  return (
    <>
      <Helmet>
        <title>About Us - Fitness Gym Albania</title>
        <meta name="description" content="Learn about Fitness Gym Albania - modern equipment, expert coaches, and a friendly community dedicated to your fitness journey." />
      </Helmet>
      <section id="about" className="py-20 bg-zinc-950">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center text-white mb-6"
          >
            About <span className="text-red-600">Us</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-16"
          >
            At Fitness Gym Albania, we're committed to transforming lives through fitness. 
            Our mission is to provide a welcoming space where everyone can pursue their health 
            and wellness goals with the best equipment, expert guidance, and a supportive community.
          </motion.p>

          {/* Highlights Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-black border border-red-600/20 rounded-xl p-8 text-center shadow-xl hover:shadow-red-600/20 transition-all"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600/10 rounded-full mb-6 text-red-600">
                  {highlight.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{highlight.title}</h3>
                <p className="text-gray-400">{highlight.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Image and CTA */}
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1685633224706-eeec3a33346d?w=800&h=1000&fit=crop&q=80"
                alt="Modern gym interior at Fitness Gym Albania"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Start Your <span className="text-red-600">Fitness Journey?</span>
              </h3>
              <p className="text-gray-300 text-lg">
                Join hundreds of members who have already transformed their lives at Fitness Gym Albania. 
                Whether you're a beginner or an experienced athlete, we have everything you need to succeed.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  Flexible membership plans
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  Personal training available
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  Clean and modern facilities
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  Convenient location and hours
                </li>
              </ul>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsApp}
                className="bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 shadow-lg transition-colors"
              >
                <MessageCircle size={24} />
                Chat on WhatsApp
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutUs;
