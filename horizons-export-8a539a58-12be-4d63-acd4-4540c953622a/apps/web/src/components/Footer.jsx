
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Instagram, Facebook, MapPin } from 'lucide-react';

function Footer() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/355XXXXXXXXX', '_blank');
  };

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: <MessageCircle size={24} />,
      url: 'https://wa.me/355XXXXXXXXX',
      color: 'hover:text-[#25D366]'
    },
    {
      name: 'Instagram',
      icon: <Instagram size={24} />,
      url: 'https://instagram.com/fitnessgymalbania',
      color: 'hover:text-pink-500'
    },
    {
      name: 'Facebook',
      icon: <Facebook size={24} />,
      url: 'https://facebook.com/fitnessgymalbania',
      color: 'hover:text-blue-500'
    }
  ];

  return (
    <footer id="contact" className="bg-black border-t border-red-600/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Get in <span className="text-red-600">Touch</span>
            </h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-gray-300">
                <MessageCircle size={20} className="text-red-600" />
                <a href="https://wa.me/355XXXXXXXXX" className="hover:text-red-600 transition-colors">
                  WhatsApp: +355 XX XXX XXXX
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail size={20} className="text-red-600" />
                <a href="mailto:info@fitnessgymalbania.com" className="hover:text-red-600 transition-colors">
                  info@fitnessgymalbania.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin size={20} className="text-red-600" />
                <span>Tirana, Albania</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mb-8">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`bg-zinc-950 p-3 rounded-full text-white ${social.color} transition-colors`}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* WhatsApp CTA */}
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

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Visit <span className="text-red-600">Us</span>
            </h3>
            <div className="relative rounded-xl overflow-hidden shadow-2xl h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47923.89823406822!2d19.792437!3d41.327953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1350310470fac5db%3A0x40092af10653720!2sTirana%2C%20Albania!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Fitness Gym Albania Location"
              ></iframe>
            </div>
            <a
              href="https://www.google.com/maps/search/Fitness+Gym+Albania+Tirana"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Get Directions
            </a>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Fitness Gym Albania. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Transform your body, transform your life.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
