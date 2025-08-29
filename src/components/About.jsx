import React from 'react';
import { motion } from 'framer-motion';
const About = () => {
  return <section id="about" className="py-16 md:py-20 section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8
      }} viewport={{
        once: true
      }} className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4 md:mb-6">About Yobe Flour & Feeds</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">Over 25 years of excellence in agricultural production and innovation</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }}>
            <img className="rounded-2xl shadow-2xl w-full h-96 object-cover" alt="Bags of Yobe Flour" src="https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/71e8cbc696bb637990b7cd29fc1bdaed.jpg" />
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} viewport={{
          once: true
        }} className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-[var(--yobe-green)]">Our Heritage</h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">Established in 1996, Yobe Flour & Feeds Mills Company Limited has been at the forefront of Nigeria's agricultural revolution. What started as a small flour mill has grown into one of West Africa's most trusted agricultural product manufacturers. 
After decades of being dormant, Gov. Buni of Yobe resuscitates Yobe Flour & feed mills in Potiskum alongside two other state owned industries.</p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Our commitment to quality, innovation, and sustainable farming practices has made us 
              a preferred partner for farmers, distributors, and consumers across the region. We take 
              pride in contributing to food security and agricultural development in Nigeria.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-[var(--yobe-green)]">25+</div>
                <div className="text-sm md:text-base text-gray-600">Years of Excellence</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-[var(--yobe-green)]">1000+</div>
                <div className="text-sm md:text-base text-gray-600">Satisfied Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default About;