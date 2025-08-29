import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header = ({ scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'mission', 'board', 'team', 'contact'];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };

  const navItems = ['home', 'about', 'services', 'mission', 'board', 'team', 'contact'];

  return (
    <motion.nav style={{ opacity: headerOpacity }} className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => handleLinkClick('home')}
          >
            <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/f272acdd6fdb6b98d55d34af24c5504f.png" alt="Yobe Flour & Feeds Mills Company Limited Logo" className="h-20 md:h-24 w-auto" />
          </motion.div>

          <div className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => handleLinkClick(item)}
                className={`nav-link capitalize font-medium ${activeSection === item ? 'text-[var(--yobe-green)] active' : 'text-gray-700 hover:text-[var(--yobe-green)]'}`}
              >
                {item === 'home' ? 'Home' : item === 'team' ? 'Management' : item}
              </button>
            ))}
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-md text-gray-700 hover:text-[var(--yobe-green)]">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 border-t"
          >
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => handleLinkClick(item)}
                className="block w-full text-left py-2 px-4 capitalize font-medium text-gray-700 hover:text-[var(--yobe-green)] hover:bg-gray-50"
              >
                {item === 'home' ? 'Home' : item === 'team' ? 'Management' : item}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Header;