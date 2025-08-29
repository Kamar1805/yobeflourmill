import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';

const MissionVision = () => {
  return (
    <section id="mission" className="py-20 section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Our Mission & Vision</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Driving agricultural excellence and sustainable development across Africa
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 justify-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center"
          >
            <div className="bg-[var(--yobe-green)] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[var(--yobe-green)] mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To provide premium quality agricultural products that nourish communities while 
              supporting sustainable farming practices and contributing to Nigeria's food security.
            </p>
            <img  class="w-full h-48 object-cover rounded-lg mt-6" alt="Farmers working in wheat fields with modern equipment" src="https://images.unsplash.com/photo-1598111541805-07846c8bfcf9" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center"
          >
            <div className="bg-[var(--yobe-green)] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[var(--yobe-green)] mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be West Africa's leading agricultural products manufacturer, recognized for innovation, 
              quality excellence, and positive impact on rural communities and economic development.
            </p>
            <img  className="w-full h-48 object-cover rounded-lg mt-6" alt="Bags of Yobe Flour" src="https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/71e8cbc696bb637990b7cd29fc1bdaed.jpg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;