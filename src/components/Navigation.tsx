import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white shadow-xl' : 'bg-white shadow-xl'
    }`}>
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Company Name - Top Left */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <img
                src="/f5e5f790-150f-4aee-add7-e291538de863.jpg"
                alt="King's Detailing Lab Logo"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-purple-500/70 shadow-lg shadow-purple-500/30"
              />
              <h1 className="text-purple-600 text-xl md:text-2xl font-bold tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
                King's Detailing Lab
              </h1>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center justify-center space-x-8 flex-1">
            <button onClick={() => scrollToSection('home')} className="text-black hover:text-purple-600 transition-colors duration-300 text-sm font-bold">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-black hover:text-purple-600 transition-colors duration-300 text-sm font-bold">
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="text-black hover:text-purple-600 transition-colors duration-300 text-sm font-bold">
              About Us
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-black hover:text-purple-600 transition-colors duration-300 text-sm font-bold">
              Pricing
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-black hover:text-purple-600 transition-colors duration-300 text-sm font-bold">
              Contact Us
            </button>
          </div>

          {/* Phone Number and CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+61480168615" className="text-black hover:text-purple-600 transition-colors duration-300 text-sm font-bold">
              0480 168 615
            </a>
            <button onClick={() => scrollToSection('contact')} className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 text-sm font-bold transition-all duration-300 shadow-lg">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-black">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;