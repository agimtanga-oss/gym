
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Check } from 'lucide-react';
import { Helmet } from 'react-helmet';

function Pricing() {
  const plans = [
    {
      id: 1,
      name: 'Monthly',
      price: '€XX',
      period: 'per month',
      popular: false,
      features: [
        'Unlimited gym access',
        'All group classes',
        'Locker room access',
        'Free WiFi',
        'Shower facilities'
      ],
      bestFor: 'Perfect for trying out the gym'
    },
    {
      id: 2,
      name: '6 Months',
      price: '€XXX',
      period: 'total (save XX%)',
      popular: true,
      features: [
        'Everything in Monthly',
        '1 free personal training session',
        'Nutrition consultation',
        'Priority class booking',
        'Guest passes (2/month)',
        'Exclusive member events'
      ],
      bestFor: 'Best value for committed members'
    },
    {
      id: 3,
      name: 'Yearly',
      price: '€XXXX',
      period: 'total (save XX%)',
      popular: false,
      features: [
        'Everything in 6 Months',
        '3 free personal training sessions',
        'Monthly body composition analysis',
        'Unlimited guest passes',
        'Exclusive merchandise',
        'VIP locker'
      ],
      bestFor: 'Maximum savings for long-term goals'
    }
  ];

  const handleWhatsApp = (planName) => {
    window.open(`https://wa.me/355XXXXXXXXX?text=I want to join the ${planName} membership`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Membership Pricing - Fitness Gym Albania</title>
        <meta name="description" content="Choose the perfect membership plan for your fitness journey. Monthly, 6-month, and yearly options available. Join on WhatsApp!" />
      </Helmet>
      <section id="pricing" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center text-white mb-4"
          >
            <span className="text-red-600">Memberships</span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-16 text-lg">
            Choose the plan that fits your fitness journey
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative bg-zinc-950 rounded-2xl p-8 shadow-2xl border-2 transition-all ${
                  plan.popular
                    ? 'border-red-600 shadow-red-600/20'
                    : 'border-gray-800 hover:border-red-600/50'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-2 rounded-full font-semibold text-sm shadow-lg">
                    Most Popular
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-red-600">{plan.price}</span>
                  </div>
                  <p className="text-gray-400">{plan.period}</p>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300">
                      <Check size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Best For */}
                <div className="bg-black/50 rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-400 mb-1">Best for:</p>
                  <p className="text-white font-semibold">{plan.bestFor}</p>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleWhatsApp(plan.name)}
                  className={`w-full py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 shadow-lg transition-colors ${
                    plan.popular
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-[#25D366] hover:bg-[#20BD5A] text-white'
                  }`}
                >
                  <MessageCircle size={24} />
                  Join on WhatsApp
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12 text-gray-400"
          >
            <p>All prices are subject to change. Contact us for current rates and special offers.</p>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Pricing;
