import React from 'react';
import { Check, Star, Crown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Pricing: React.FC = () => {
  const headerAnimation = useScrollAnimation();
  const cardsAnimation = useScrollAnimation();
  const additionalAnimation = useScrollAnimation();
  const guaranteeAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const packages = [
    {
      name: "Basic Wash",
      price: "$25",
      duration: "30 min",
      icon: <Check className="w-6 h-6" />,
      popular: false,
      description: "Perfect for regular maintenance and quick touch-ups",
      features: [
        "Exterior hand wash",
        "Wheel cleaning",
        "Tire shine",
        "Basic interior vacuum",
        "Window cleaning (exterior)",
        "Air freshener"
      ],
      buttonText: "Choose Basic"
    },
    {
      name: "Premium Detail",
      price: "$75",
      duration: "2 hours",
      icon: <Star className="w-6 h-6" />,
      popular: true,
      description: "Our most popular package with comprehensive care",
      features: [
        "Everything in Basic",
        "Interior deep cleaning",
        "Dashboard conditioning",
        "Leather treatment",
        "Window cleaning (interior/exterior)",
        "Premium wax application",
        "Tire and rim detailing",
        "Door jamb cleaning"
      ],
      buttonText: "Choose Premium"
    },
    {
      name: "Deluxe Package",
      price: "$150",
      duration: "4 hours",
      icon: <Crown className="w-6 h-6" />,
      popular: false,
      description: "Ultimate care for the most discerning car owners",
      features: [
        "Everything in Premium",
        "Paint correction (minor)",
        "Ceramic coating application",
        "Engine bay cleaning",
        "Headlight restoration",
        "Trunk/cargo area detailing",
        "Floor mat deep cleaning",
        "6-month protection warranty"
      ],
      buttonText: "Choose Deluxe"
    }
  ];

  const additionalServices = [
    { service: "Paint Correction (Full)", price: "$200-400" },
    { service: "Ceramic Coating (Professional)", price: "$300-600" },
    { service: "Headlight Restoration", price: "$50" },
    { service: "Engine Bay Cleaning", price: "$40" },
    { service: "Pet Hair Removal", price: "$30" },
    { service: "Odor Elimination", price: "$45" }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-purple-950 via-black to-purple-900">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div
          ref={headerAnimation.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Service Packages
          </h2>
          <p className="text-purple-200 text-lg max-w-3xl mx-auto leading-relaxed font-medium">
            Choose the perfect package for your vehicle's needs. All packages include 
            our satisfaction guarantee and premium products.
          </p>
        </div>

        {/* Pricing Cards */}
        <div 
          ref={cardsAnimation.ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-black/50 backdrop-blur-sm border-2 p-8 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 hover:border-purple-400 group ${
                pkg.popular ? 'border-purple-400 shadow-2xl shadow-purple-400/40' : 'border-purple-500/30'
              } ${
                cardsAnimation.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-purple-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider shadow-lg rounded">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-8">
                <div className="text-purple-400 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {pkg.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="text-4xl font-bold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors duration-300">
                  {pkg.price}
                </div>
                <div className="text-purple-200 text-sm mb-4 font-semibold">
                  Estimated time: {pkg.duration}
                </div>
                <p className="text-purple-100 text-sm leading-relaxed font-medium">
                  {pkg.description}
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-purple-100 text-sm flex items-start font-medium">
                    <Check className="w-4 h-4 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => scrollToSection('contact')}
                className={`w-full py-4 text-base font-bold transition-all duration-300 shadow-xl rounded-lg ${
                  pkg.popular
                    ? 'bg-purple-600 hover:bg-purple-500 text-white'
                    : 'border-2 border-purple-400 text-white hover:bg-purple-600 hover:border-purple-600'
                }`}
              >
                {pkg.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div
          ref={additionalAnimation.ref}
          className={`bg-black/50 backdrop-blur-sm border-2 border-purple-500/30 p-8 transition-all duration-1000 ${
            additionalAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Additional Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-3 border-b border-purple-500/30 last:border-b-0">
                <span className="text-purple-100 font-semibold">{item.service}</span>
                <span className="text-purple-400 font-bold">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Section */}
        <div
          ref={guaranteeAnimation.ref}
          className={`text-center mt-16 bg-black/50 backdrop-blur-sm border-2 border-purple-500/30 p-8 transition-all duration-1000 ${
            guaranteeAnimation.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h3 className="text-xl font-bold text-purple-400 mb-4">
            100% Satisfaction Guarantee
          </h3>
          <p className="text-purple-100 leading-relaxed max-w-2xl mx-auto font-medium">
            We stand behind our work. If you're not completely satisfied with our service, 
            we'll make it right or provide a full refund. Your happiness is our commitment.
          </p>
        </div>

        {/* CTA Section */}
        <div
          ref={ctaAnimation.ref}
          className={`text-center mt-16 transition-all duration-1000 ${
            ctaAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-white mb-8 text-lg font-bold">
            Ready to book your service?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollToSection('contact')} className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 text-base font-bold transition-all duration-300 shadow-xl rounded-lg">
              Book Online
            </button>
            <a href="tel:+61480168615" className="border-2 border-purple-400 text-white hover:bg-purple-600 hover:border-purple-600 px-8 py-4 text-base font-bold transition-all duration-300 text-center shadow-xl rounded-lg">
              Call 0480 168 615
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;