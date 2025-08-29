import React from 'react';

const Footer = ({ scrollToSection }) => {
  const navItems = ['About', 'Services', 'Mission', 'Board', 'Management', 'Contact'];

  return (
    <footer className="bg-[var(--yobe-dark-green)] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/ff6fa825-a184-45b6-bf3b-b0403978a24c/cbbd29ff3d89ebc6c275f6ae06fc4320.png" alt="Yobe Flour & Feeds Mills Company Limited Logo" className="h-12 w-12" />
              <span className="text-xl font-bold">Yobe Flour & Feeds</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Leading Nigeria's agricultural transformation with premium quality products since 1996.
            </p>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Quick Links</span>
            <div className="space-y-2">
              {navItems.map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block text-gray-300 hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contact Info</span>
            <div className="space-y-2 text-gray-300">
              <p>POTISKUM INDUSTRIAL LAYOUT ALONG MADUGURI RD.</p>
              <p>Yobe State, Nigeria</p>
              <p>Phone: 08133483551</p>
              <p>Email: info@yobeflourandfeedmill.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 Yobe Flour & Feeds Mills Company Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;