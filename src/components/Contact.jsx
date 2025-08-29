
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-20 section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4 md:mb-6">Get In Touch</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help and answer any question you might have. We look forward to hearing from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-start space-x-4">
              <div className="bg-[var(--yobe-light-green)] p-3 rounded-full">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--yobe-green)]">Our Address</h3>
                <p className="text-gray-700">POTISKUM INDUSTRIAL LAYOUT ALONG MADUGURI RD., Yobe State, Nigeria</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-[var(--yobe-light-green)] p-3 rounded-full">
                <Mail className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--yobe-green)]">Email Us</h3>
                <p className="text-gray-700">info@yobeflourandfeedmill.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-[var(--yobe-light-green)] p-3 rounded-full">
                <Phone className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--yobe-green)]">Call Us</h3>
                <p className="text-gray-700">08133483551</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-bold text-[var(--yobe-green)] mb-6">Business Hours</h3>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between"><span>Monday - Friday</span> <span>8:00 AM - 5:00 PM</span></div>
              <div className="flex justify-between"><span>Saturday</span> <span>9:00 AM - 1:00 PM</span></div>
              <div className="flex justify-between"><span>Sunday</span> <span>Closed</span></div>
            </div>
            <div className="mt-6">
              <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/cac0e8c58d35debeaa6ffabfd14558c5.png" alt="Yobe Flour & Feeds Mill" className="rounded-lg w-full h-auto object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
