
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Shield, Users, Star } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Local Afghan Guides',
      description: 'Expert local guides who know every hidden gem and can share authentic stories about Afghan culture and history.',
      color: 'text-afghan-blue-600'
    },
    {
      icon: Shield,
      title: 'Secure Transportation',
      description: 'Safe and reliable transportation with experienced drivers who prioritize your security and comfort throughout your journey.',
      color: 'text-afghan-gold-600'
    },
    {
      icon: Users,
      title: 'Cultural Immersion',
      description: 'Deep cultural experiences including traditional meals, local customs, and authentic interactions with Afghan communities.',
      color: 'text-afghan-earth-600'
    },
    {
      icon: Star,
      title: 'Affordable Packages',
      description: 'Competitive pricing with comprehensive packages that offer exceptional value for authentic Afghan travel experiences.',
      color: 'text-afghan-blue-700'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Travel 
            <span className="text-transparent bg-gradient-to-r from-afghan-blue-600 to-afghan-gold-600 bg-clip-text"> With Us?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide authentic, safe, and culturally immersive experiences that showcase 
            the true beauty and hospitality of Afghanistan
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="text-center p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 border-0 bg-gradient-to-br from-gray-50 to-white"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardContent className="p-0">
                {/* Icon */}
                <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-afghan-blue-700 transition-colors duration-200">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-afghan-blue-600 to-afghan-blue-700 rounded-3xl p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">500+</h3>
              <p className="text-blue-100">Happy Travelers</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">50+</h3>
              <p className="text-blue-100">Tour Packages</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">15+</h3>
              <p className="text-blue-100">Destinations</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">4.9★</h3>
              <p className="text-blue-100">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
