import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Users, MapPin, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PopularPackages = () => {
  const navigate = useNavigate();
  const packages = [
    {
      id: 1,
      title: '7-Day Silk Road Tour',
      subtitle: 'Historic Trade Route Experience',
      image: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '7 days / 6 nights',
      groupSize: '8-12 people',
      rating: 4.9,
      price: 899,
      originalPrice: 1199,
      highlights: ['Herat Citadel', 'Blue Mosque', 'Traditional Bazaars', 'Local Cuisine'],
      description: 'Follow the ancient Silk Road through Afghanistan\'s most historic cities and experience the rich cultural heritage.',
      featured: true,
      cityValue: 'herat',
    },
    {
      id: 2,
      title: 'Historical Herat Package',
      subtitle: 'Pearl of Khorasan',
      image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '4 days / 3 nights',
      groupSize: '6-10 people',
      rating: 4.8,
      price: 549,
      originalPrice: 699,
      highlights: ['Herat Citadel', 'Friday Mosque', 'Gawhar Shad Mausoleum', 'Pottery Workshops'],
      description: 'Explore Herat\'s magnificent architecture and vibrant arts scene in this comprehensive cultural tour.',
      cityValue: 'herat',
    },
    {
      id: 3,
      title: 'Spiritual Journey to Mazar',
      subtitle: 'Pilgrimage & Culture',
      image: 'https://images.unsplash.com/photo-1469041797191-50ace28483c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '5 days / 4 nights',
      groupSize: '10-15 people',
      rating: 4.7,
      price: 649,
      originalPrice: 849,
      highlights: ['Blue Mosque', 'Balkh Ancient City', 'Nowruz Celebrations', 'Sufi Music'],
      description: 'A spiritual and cultural journey to the sacred Blue Mosque and ancient Balkh, the mother of cities.',
      cityValue: 'mazar',
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Popular
            <span className="text-transparent bg-gradient-to-r from-afghan-blue-600 to-afghan-gold-600 bg-clip-text"> Packages</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Carefully crafted tour packages that showcase the best of Afghanistan's culture, history, and natural beauty
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card 
              key={pkg.id}
              className={`group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                pkg.featured ? 'ring-2 ring-afghan-gold-400 lg:scale-105' : ''
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Featured Badge */}
              {pkg.featured && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-afghan-gold-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="w-4 h-4 text-afghan-gold-500 fill-current" />
                  <span className="text-sm font-semibold ml-1">{pkg.rating}</span>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Title & Subtitle */}
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{pkg.title}</h3>
                <p className="text-afghan-blue-600 font-medium mb-3">{pkg.subtitle}</p>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{pkg.description}</p>

                {/* Tour Details */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{pkg.groupSize}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
                  <div className="flex flex-wrap gap-1">
                    {pkg.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-afghan-blue-50 text-afghan-blue-700 px-2 py-1 rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">${pkg.price}</span>
                    <span className="text-lg text-gray-500 line-through ml-2">${pkg.originalPrice}</span>
                    <p className="text-sm text-gray-500">per person</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600 font-semibold text-sm">
                      Save ${pkg.originalPrice - pkg.price}
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                {/* Navigates to the booking page for the main city of the package */}
                <Button className="w-full btn-primary group-hover:bg-afghan-blue-600 transition-colors duration-200" onClick={() => navigate(`/booking/${pkg.cityValue}`)}>
                  <MapPin className="w-4 h-4 mr-2" />
                  Book This Tour
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="btn-secondary text-lg px-8 py-3">
            View All Packages
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PopularPackages;
