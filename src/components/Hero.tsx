import React, { useEffect, useState } from 'react';

interface StatisticProps {
  number: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

const Statistic: React.FC<StatisticProps> = ({ number, label, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = number / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
          setCount(number);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  return (
    <div className="text-center">
      <div className={`text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 drop-shadow-lg ${
        isVisible ? 'animate-count-up' : 'opacity-0'
      }`} style={{textShadow: '0 4px 8px rgba(0,0,0,0.9), 0 2px 4px rgba(0,0,0,0.8)'}}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-purple-300 text-xs md:text-sm font-bold uppercase tracking-wider drop-shadow-lg" style={{textShadow: '0 2px 6px rgba(0,0,0,0.9)'}}>
        {label}
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(true);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-black to-purple-800">

      {/* Full Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <div
          className={`w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-1000 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          style={{
            backgroundImage: 'url(https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3gWBw2OTA4nvarVOk2dBDewmu3o6XtfHZcsl7)',
            filter: 'brightness(0.5) contrast(1.2)',
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
            perspective: '1000px',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            WebkitBackfaceVisibility: 'hidden',
            WebkitTransform: 'translate3d(0, 0, 0)',
          }}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Overlay for better text readability with purple tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-purple-900/50 to-black/70" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col h-full max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Top Section - Text Content */}
        <div className="flex-1 flex items-start justify-center pt-32">
          <div className="max-w-4xl text-center">
            {/* Main Headline */}
            <div className={`transform transition-all duration-1000 ease-out ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-[0.9] tracking-tight">
                <span className="text-purple-400 drop-shadow-2xl" style={{textShadow: '0 4px 12px rgba(0,0,0,0.9)'}}>King's Detailing Lab</span><br />
                <span className="text-white drop-shadow-2xl" style={{textShadow: '0 4px 12px rgba(0,0,0,0.9)'}}>Your Car, Our Science</span>
              </h1>
            </div>

            {/* Description */}
            <div className={`transform transition-all duration-1000 ease-out delay-300 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <p className="text-white text-base md:text-lg lg:text-xl mb-8 leading-relaxed max-w-2xl mx-auto font-semibold drop-shadow-2xl" style={{textShadow: '0 4px 12px rgba(0,0,0,0.9), 0 2px 6px rgba(0,0,0,0.8)'}}>
                Experience the ultimate shine and protection for your vehicle. Our expert team uses top-notch products and techniques to ensure your car looks its best.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className={`transform transition-all duration-1000 ease-out delay-600 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => scrollToSection('contact')} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-base font-bold transition-all duration-300 min-w-[120px] shadow-2xl rounded-lg border-2 border-purple-400">
                  Book Now
                </button>
                <a href="tel:+61480168615" className="border-2 border-white bg-white text-black hover:bg-purple-600 hover:border-purple-400 hover:text-white px-8 py-4 text-base font-bold transition-all duration-300 min-w-[120px] text-center shadow-2xl rounded-lg">
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Statistics */}
        <div className="pb-20">
          <div className={`transform transition-all duration-1000 ease-out delay-900 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            {/* Statistics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8">
              <Statistic
                number={5000}
                suffix="+"
                label="Cars Detailed"
              />
              <Statistic
                number={15}
                label="Years Experience"
              />
              <Statistic
                number={98}
                suffix="%"
                label="Customer Satisfaction"
              />
              <Statistic
                number={24}
                suffix="/7"
                label="Support Available"
              />
            </div>

            {/* Additional Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t-2 border-purple-400/50">
              <div className="text-center">
                <div className="text-lg md:text-xl font-bold text-white mb-2 drop-shadow-lg" style={{textShadow: '0 2px 6px rgba(0,0,0,0.9)'}}>Premium Products</div>
                <p className="text-purple-300 text-sm font-semibold drop-shadow-lg" style={{textShadow: '0 2px 4px rgba(0,0,0,0.9)'}}>Only the finest detailing products</p>
              </div>
              <div className="text-center">
                <div className="text-lg md:text-xl font-bold text-white mb-2 drop-shadow-lg" style={{textShadow: '0 2px 6px rgba(0,0,0,0.9)'}}>Expert Team</div>
                <p className="text-purple-300 text-sm font-semibold drop-shadow-lg" style={{textShadow: '0 2px 4px rgba(0,0,0,0.9)'}}>Certified professionals with experience</p>
              </div>
              <div className="text-center">
                <div className="text-lg md:text-xl font-bold text-white mb-2 drop-shadow-lg" style={{textShadow: '0 2px 6px rgba(0,0,0,0.9)'}}>Guaranteed Results</div>
                <p className="text-purple-300 text-sm font-semibold drop-shadow-lg" style={{textShadow: '0 2px 4px rgba(0,0,0,0.9)'}}>100% satisfaction guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;