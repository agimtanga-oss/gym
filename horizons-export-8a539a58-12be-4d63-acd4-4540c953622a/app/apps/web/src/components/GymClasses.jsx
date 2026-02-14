
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Clock, TrendingUp } from 'lucide-react';
import { Helmet } from 'react-helmet';

function GymClasses() {
  const classes = [
    {
      id: 1,
      name: 'Strength Training',
      description: 'Build muscle and increase power with our comprehensive strength program',
      duration: '60 min',
      level: 'Intermediate',
      image: 'https://images.unsplash.com/photo-1595235384607-1b28167f8d2f?w=1600&h=900&fit=crop&q=80'
    },
    {
      id: 2,
      name: 'Cardio Burn',
      description: 'High-energy cardio sessions to boost endurance and burn calories',
      duration: '45 min',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1660921033451-ff4c849bfc99?w=1600&h=900&fit=crop&q=80'
    },
    {
      id: 3,
      name: 'Functional Training',
      description: 'Improve everyday movements with functional fitness exercises',
      duration: '50 min',
      level: 'Intermediate',
      image: 'https://images.unsplash.com/photo-1637666133087-23b7138ea721?w=1600&h=900&fit=crop&q=80'
    },
    {
      id: 4,
      name: 'HIIT',
      description: 'Intense interval training for maximum results in minimum time',
      duration: '30 min',
      level: 'Advanced',
      image: 'https://images.unsplash.com/photo-1679500502523-b40fb6f0563d?w=1600&h=900&fit=crop&q=80'
    },
    {
      id: 5,
      name: 'Abs & Core',
      description: 'Targeted core workouts for a stronger, more stable midsection',
      duration: '40 min',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1600&h=900&fit=crop&q=80'
    },
    {
      id: 6,
      name: 'Mobility & Stretching',
      description: 'Enhance flexibility and prevent injuries with guided stretching',
      duration: '45 min',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1671726203449-34e89df45211?w=1600&h=900&fit=crop&q=80'
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-600';
      case 'Intermediate':
        return 'bg-yellow-600';
      case 'Advanced':
        return 'bg-red-600';
      default:
        return 'bg-gray-600';
    }
  };

  const handleWhatsApp = (className) => {
    window.open(`https://wa.me/355XXXXXXXXX?text=I want to reserve ${className}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Gym Classes - Fitness Gym Albania</title>
        <meta name="description" content="Explore our diverse gym classes including Strength Training, Cardio Burn, HIIT, and more. Reserve your spot on WhatsApp!" />
      </Helmet>
      <section id="classes" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center text-white mb-4"
          >
            Our <span className="text-red-600">Classes</span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12 text-lg">
            Choose from our variety of expert-led fitness classes
          </p>

          <div className="space-y-6 max-w-6xl mx-auto">
            {classes.map((gymClass, index) => (
              <motion.div
                key={gymClass.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden group shadow-2xl"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={gymClass.image}
                    alt={`${gymClass.name} class at Fitness Gym Albania`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50"></div>
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-center p-8 md:p-12">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`${getLevelColor(gymClass.level)} text-white px-4 py-1 rounded-full text-sm font-semibold`}>
                        {gymClass.level}
                      </span>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock size={18} />
                        <span>{gymClass.duration}</span>
                      </div>
                    </div>

                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
                      {gymClass.name}
                    </h3>
                    <p className="text-lg md:text-xl text-gray-300 mb-6">
                      {gymClass.description}
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleWhatsApp(gymClass.name)}
                      className="bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 shadow-lg transition-colors"
                    >
                      <MessageCircle size={24} />
                      Reserve on WhatsApp
                    </motion.button>
                  </div>
                </div>

                {/* Rank Number */}
                <div className="absolute top-4 right-4 bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                  {index + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default GymClasses;
