import React from 'react';
import { Car, Droplets, Shield, Sparkles, Zap, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Services: React.FC = () => {
  const headerAnimation = useScrollAnimation();
  const gridAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const services = [
    {
      icon: <Car className="w-8 h-8" />,
      title: "Exterior Wash & Dry",
      description: "Complete exterior cleaning with premium soap, hand wash, and spot-free rinse. Includes wheel cleaning and tire shine.",
      features: ["Hand wash", "Wheel cleaning", "Tire shine", "Spot-free rinse"]
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Interior Detailing",
      description: "Deep cleaning of all interior surfaces including vacuuming, dashboard cleaning, and leather conditioning.",
      features: ["Complete vacuuming", "Dashboard cleaning", "Leather conditioning", "Window cleaning"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Wax Protection",
      description: "Premium wax application for long-lasting shine and protection against environmental elements.",
      features: ["Premium wax", "UV protection", "Water repellent", "6-month protection"]
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Paint Correction",
      description: "Professional paint correction to remove swirl marks, scratches, and restore your vehicle's original luster.",
      features: ["Scratch removal", "Swirl mark correction", "Paint restoration", "Professional grade tools"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Ceramic Coating",
      description: "Advanced ceramic coating application for ultimate protection and hydrophobic properties.",
      features: ["9H hardness", "Hydrophobic coating", "2-year warranty", "Enhanced gloss"]
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Full Detail Package",
      description: "Complete interior and exterior detailing service for the ultimate car care experience.",
      features: ["Everything included", "Engine bay cleaning", "Headlight restoration", "Premium service"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-black via-purple-950 to-black">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div
          ref={headerAnimation.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Services
          </h2>
          <p className="text-purple-200 text-lg max-w-3xl mx-auto leading-relaxed font-medium">
            From basic washes to premium detailing, we offer comprehensive car care services 
            to keep your vehicle looking its absolute best.
          </p>
        </div>

        {/* Services Grid */}
        <div 
          ref={gridAnimation.ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-purple-900/30 backdrop-blur-sm border-2 border-purple-500/30 hover:border-purple-400 p-8 transition-all duration-700 group ${
                gridAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`
              }}
            >
              <div className="text-purple-400 mb-6 group-hover:scale-110 transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-4">
                {service.title}
              </h3>

              <p className="text-purple-200 mb-6 leading-relaxed font-medium">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-purple-100 text-sm flex items-center font-medium">
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div
          ref={ctaAnimation.ref}
          className={`text-center mt-16 transition-all duration-1000 ${
            ctaAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-white mb-8 text-lg font-bold">
            Ready to give your car the care it deserves?
          </p>
          <button onClick={() => scrollToSection('contact')} className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 text-base font-bold transition-all duration-300 shadow-xl rounded-lg">
            Book Your Service
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;