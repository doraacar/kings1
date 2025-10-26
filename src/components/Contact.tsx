import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact: React.FC = () => {
  const headerAnimation = useScrollAnimation();
  const contentAnimation = useScrollAnimation();
  const emergencyAnimation = useScrollAnimation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: "0480 168 615",
      link: "tel:+61480168615"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: "info@kingsdetailinglab.com",
      link: "mailto:info@kingsdetailinglab.com"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: "123 Main Street, Brisbane, QLD 4000",
      link: "https://maps.google.com"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: "Mon-Sat: 8AM-6PM, Sun: 10AM-4PM",
      link: null
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 6:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 4:00 PM" }
  ];

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        <div
          ref={headerAnimation.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get In Touch
          </h2>
          <p className="text-purple-200 text-lg max-w-3xl mx-auto leading-relaxed font-medium">
            Ready to give your vehicle the care it deserves? Contact us today to schedule
            your appointment or get a custom quote for your specific needs.
          </p>
        </div>

        <div
          ref={contentAnimation.ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
        >
          <div className={`transition-all duration-1000 ${
            contentAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <h3 className="text-2xl font-bold text-white mb-8">
              Contact Information
            </h3>

            <div className="space-y-6 mb-12">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-purple-900/30 backdrop-blur-sm border-2 border-purple-500/30 hover:border-purple-400 p-6 transition-all duration-300"
                  style={{
                    transitionDelay: `${index * 100}ms`
                  }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-purple-400 flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">
                        {info.title}
                      </h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-purple-200 hover:text-purple-400 transition-colors duration-300 font-medium"
                        >
                          {info.details}
                        </a>
                      ) : (
                        <p className="text-purple-200 font-medium">
                          {info.details}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-purple-900/30 backdrop-blur-sm border-2 border-purple-500/30 hover:border-purple-400 p-6 transition-all duration-300">
              <h4 className="text-white font-bold mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-purple-400" />
                Business Hours
              </h4>
              <div className="space-y-3">
                {businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-purple-500/30 last:border-b-0">
                    <span className="text-purple-200 font-medium">{schedule.day}</span>
                    <span className="text-white font-bold">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 ${
            contentAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <h3 className="text-2xl font-bold text-white mb-8">
              Request a Quote
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-white text-sm font-bold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-purple-900/30 border-2 border-purple-500/50 text-white placeholder-purple-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white text-sm font-bold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-purple-900/30 border-2 border-purple-500/50 text-white placeholder-purple-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-white text-sm font-bold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-purple-900/30 border-2 border-purple-500/50 text-white placeholder-purple-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-white text-sm font-bold mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-purple-900/30 border-2 border-purple-500/50 text-white focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                  >
                    <option value="">Select a service</option>
                    <option value="basic-wash">Basic Wash</option>
                    <option value="premium-detail">Premium Detail</option>
                    <option value="deluxe-package">Deluxe Package</option>
                    <option value="paint-correction">Paint Correction</option>
                    <option value="ceramic-coating">Ceramic Coating</option>
                    <option value="custom-quote">Custom Quote</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-white text-sm font-bold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-purple-900/30 border-2 border-purple-500/50 text-white placeholder-purple-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300 resize-vertical"
                  placeholder="Tell us about your vehicle and any specific requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 text-base font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl rounded-lg"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        <div
          ref={emergencyAnimation.ref}
          className={`mt-16 text-center bg-purple-900/30 backdrop-blur-sm border-2 border-purple-500/30 p-8 transition-all duration-1000 ${
            emergencyAnimation.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h3 className="text-xl font-bold text-purple-400 mb-4">
            Need Immediate Service?
          </h3>
          <p className="text-purple-100 mb-6 font-semibold">
            For urgent requests or same-day appointments, give us a call directly.
          </p>
          <a
            href="tel:+61480168615"
            className="inline-flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 text-base font-bold transition-all duration-300 shadow-xl rounded-lg"
          >
            <Phone className="w-5 h-5" />
            <span>Call Now: 0480 168 615</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
