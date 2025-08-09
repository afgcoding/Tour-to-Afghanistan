import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Star } from 'lucide-react';
import DestinationCard from './DestinationCard';
import { useDestinations } from '@/hooks/useDestinations';

const Destinations = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const city = params.get('city');
  const { destinations, loading, error, refresh } = useDestinations();

  // Filter destinations if a city is selected in the query params
  const filteredDestinations = city
    ? destinations.filter(d => d.cityValue === city)
    : destinations;

  if (loading) return <div className="text-center py-20">Loading destinations...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Top Afghan 
            <span className="text-transparent bg-gradient-to-r from-afghan-blue-600 to-afghan-gold-600 bg-clip-text"> Destinations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the most beautiful and culturally rich destinations that Afghanistan has to offer
          </p>
        </div>
        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredDestinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onExplore={() => navigate(`/booking/${encodeURIComponent(destination.name)}`)}
              animationDelay={index * 0.1}
            />
          ))}
        </div>
        {/* View All Button */}
        <div className="text-center mt-6">
          <Button size="lg" variant="outline" className="btn-secondary text-lg px-8 py-3 mr-4" onClick={refresh}>
            Refresh Destinations
          </Button>
          <Button size="lg" variant="outline" className="btn-secondary text-lg px-8 py-3" onClick={() => navigate('/destinations')}>
            View All Destinations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;
