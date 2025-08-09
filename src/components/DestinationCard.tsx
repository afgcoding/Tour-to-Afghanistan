import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Star } from 'lucide-react';

interface Destination {
  id: number;
  name: string;
  subtitle: string;
  image: string;
  duration: string;
  rating: number;
  description: string;
  price: string;
}

interface DestinationCardProps {
  destination: Destination;
  onExplore: () => void;
  animationDelay?: number;
}

const placeholderImage = '/placeholder.svg';

const getImageSrc = (image: string) => {
  if (!image) return placeholderImage;
  // If image is already a full URL or starts with '/', use as is
  if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')) {
    return image;
  }
  // Otherwise, assume it's a filename and prefix with /uploads/
  return '/uploads/' + image;
};

const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onExplore, animationDelay = 0 }) => (
  <Card
    className="group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
    style={{ animationDelay: `${animationDelay}s` }}
  >
    <div className="relative overflow-hidden">
      <img
        src={getImageSrc(destination.image)}
        alt={destination.name}
        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
        onError={e => {
          const target = e.target as HTMLImageElement;
          if (target.src !== window.location.origin + placeholderImage) {
            target.src = placeholderImage;
          }
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      {/* Price Badge */}
      <div className="absolute top-4 left-4">
        <span className="bg-afghan-gold-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {destination.price}
        </span>
      </div>
      {/* Rating */}
      <div className="absolute top-4 right-4 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
        <Star className="w-4 h-4 text-afghan-gold-500 fill-current" />
        <span className="text-sm font-semibold ml-1">{destination.rating}</span>
      </div>
    </div>
    <CardContent className="p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-1">{destination.name}</h3>
      <p className="text-afghan-blue-600 font-medium mb-3">{destination.subtitle}</p>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{destination.description}</p>
      {/* Duration */}
      <div className="flex items-center text-gray-500 mb-4">
        <Clock className="w-4 h-4 mr-2" />
        <span className="text-sm">{destination.duration}</span>
      </div>
      <Button className="w-full btn-primary group-hover:bg-afghan-blue-600 transition-colors duration-200" onClick={onExplore}>
        <MapPin className="w-4 h-4 mr-2" />
        Explore Now
      </Button>
    </CardContent>
  </Card>
);

export default DestinationCard; 