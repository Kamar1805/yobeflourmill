import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = ({ scrollToSection }) => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      <div className="absolute inset-0 hero-bg"></div>
      <div className="absolute inset-0">
        <img  className="w-full h-full object-cover opacity-20" alt="Yobe Flour & Feeds Mills industrial facility" src="https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/c5474697d5cb7d88e5d2096cab8653ce.jpg" />
      </div>
      
      <motion.div style={{ y: heroY }} className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/f272acdd6fdb6b98d55d34af24c5504f.png" alt="Yobe Flour & Feeds Mills Company Limited Logo" className="h-28 md:h-48 w-auto mx-auto mb-4 floating-animation" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-7xl font-bold mb-4 leading-tight"
        >
          Yobe Flour & Feeds Mills
          <span className="block text-xl md:text-4xl font-normal mt-2 text-[var(--yobe-accent)]">
            Company Limited
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-2xl mb-4 font-light"
        >
          Premium Agricultural Products Since 1996
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-sm md:text-xl mb-10 max-w-3xl mx-auto opacity-90"
        >
          Leading Nigeria's agricultural transformation with quality flour production, 
          nutritious animal feeds, and innovative farming solutions for over two decades.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button onClick={() => scrollToSection('about')} className="bg-white text-[var(--yobe-green)] hover:bg-gray-100 px-8 py-3 text-lg font-semibold pulse-green">
            About Us
          </Button>
          <Button onClick={() => scrollToSection('contact')} variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--yobe-green)] px-8 py-3 text-lg font-semibold">
            Get In Touch
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;