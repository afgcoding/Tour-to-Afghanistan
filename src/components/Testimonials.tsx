
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'London, UK',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'An absolutely incredible journey through Afghanistan. The local guides were phenomenal, and I felt safe throughout the entire trip. The Blue Mosque in Mazar-e-Sharif was breathtaking!',
      tour: '7-Day Silk Road Tour'
    },
    {
      id: 2,
      name: 'Marco Rodriguez',
      location: 'Barcelona, Spain',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'The cultural immersion was beyond my expectations. Staying with local families and experiencing authentic Afghan hospitality was life-changing. Band-e-Amir lakes were like paradise.',
      tour: 'Historical Herat Package'
    },
    {
      id: 3,
      name: 'Emma Thompson',
      location: 'Melbourne, Australia',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'I was hesitant at first, but this trip exceeded all my expectations. The organization was perfect, the food was amazing, and the people were incredibly welcoming. Highly recommended!',
      tour: 'Spiritual Journey to Mazar'
    },
    {
      id: 4,
      name: 'David Kim',
      location: 'Seoul, South Korea',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'As a photographer, I was amazed by the stunning landscapes and rich culture. Every moment was picture-worthy. The team made sure I captured the best shots while respecting local customs.',
      tour: 'Photography Adventure'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-afghan-blue-50 to-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Traveler
            <span className="text-transparent bg-gradient-to-r from-afghan-blue-600 to-afghan-gold-600 bg-clip-text"> Testimonials</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from international travelers who have experienced the magic of Afghanistan with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id}
              className="group p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white border-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                {/* Rating Stars */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-afghan-gold-500 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Tour Info */}
                <div className="mb-4">
                  <span className="inline-block bg-afghan-blue-50 text-afghan-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {testimonial.tour}
                  </span>
                </div>

                {/* User Info */}
                <div className="flex items-center">
                  <Avatar className="w-12 h-12 mr-4">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-afghan-blue-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
              <div className="flex mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-afghan-gold-500 fill-current" />
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-afghan-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Happy Travelers</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-afghan-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
