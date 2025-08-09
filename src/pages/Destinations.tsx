import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Clock, Star, Search, Filter } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DestinationCard from '@/components/DestinationCard';
import { useDestinations } from '@/hooks/useDestinations';
import { useEffect } from 'react';

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const navigate = useNavigate();
  const { destinations, loading, error, refresh } = useDestinations();

  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.subtitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDuration = selectedDuration === 'all' || destination.duration.includes(selectedDuration);
    return matchesSearch && matchesDuration;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section - Modern with Background Image */}
      <section className="relative min-h-[320px] md:min-h-[400px] py-20 flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero_video/pexels-qasimmirzaie-20091910.jpg')" }} />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="relative z-20 container-max section-padding text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
            Explore Afghan
            <span className="text-transparent bg-gradient-to-r from-white to-afghan-gold-200 bg-clip-text"> Destinations</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-6 drop-shadow">
            Discover the most beautiful and culturally rich destinations that Afghanistan has to offer
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-12 bg-white">
        <div className="container-max section-padding">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search destinations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  <SelectItem value="2-3">2-3 days</SelectItem>
                  <SelectItem value="3-5">3-5 days</SelectItem>
                  <SelectItem value="4-6">4-6 days</SelectItem>
                  <SelectItem value="5-7">5-7 days</SelectItem>
                  <SelectItem value="7-10">7-10 days</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="budget">Budget ($200-400)</SelectItem>
                  <SelectItem value="mid">Mid-Range ($400-600)</SelectItem>
                  <SelectItem value="luxury">Luxury ($600+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" className="btn-secondary">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20">
        <div className="container-max section-padding">
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {filteredDestinations.length} Destinations Found
              </h2>
              <p className="text-gray-600">
                Discover amazing places to visit in Afghanistan
              </p>
            </div>
            <Button variant="outline" className="btn-secondary" onClick={refresh}>
              Refresh Destinations
            </Button> 
          </div>
          {loading && <div className="text-center py-20">Loading destinations...</div>}
          {error && <div className="text-center py-20 text-red-500">{error}</div>}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredDestinations.map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onExplore={() => navigate(`/booking/${encodeURIComponent(destination.name)}`)}
                animationDelay={index * 0.1}
              />
            ))}
          </div>
          {filteredDestinations.length === 0 && !loading && !error && (
            <div className="text-center py-20">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No destinations found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Destinations; 